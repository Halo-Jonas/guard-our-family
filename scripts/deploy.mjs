/* =========================================================================
   deploy.mjs — 一键部署到 Cloudflare Pages

   用法（在项目根目录）：
     node scripts/deploy.mjs           检查 → 上传 → 逐个文件验证线上能打开
     node scripts/deploy.mjs --check   只做本地检查，不上传

   第一次用、或登录过期时，会自动打开浏览器让你登录 Cloudflare。
   想换项目名（也就是换网址）：设置环境变量 CF_PAGES_PROJECT。

   只上传 git 已跟踪的文件：没 git add 的文件（比如还没打码的原始截图）不会被公开。
   ========================================================================= */
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PROJECT = process.env.CF_PAGES_PROJECT || 'guard-our-family';
const BRANCH = 'main'; // Cloudflare 上的「正式版」分支名，与本地在哪个分支无关
const WRANGLER = 'wrangler@4.173.1';
const SITE = ['index.html', 'cases.html', 'slides.js', 'cases.js', 'assets', 'slides', 'images'];
const MAX_FILE = 25 * 1024 * 1024; // Cloudflare Pages 单文件上限

const NOT_FOUND_PAGE = `<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0"><title>找不到这一页</title></head>
<body style="font-family:sans-serif;text-align:center;padding:15vh 1rem;font-size:1.5rem">
<p>找不到这一页</p><p><a href="/">回到首页</a></p></body></html>
`;

class DeployError extends Error {}

function git(...args) {
  const r = spawnSync('git', args, { cwd: ROOT, encoding: 'utf8' });
  if (r.status !== 0) throw new DeployError(`git ${args[0]} 失败：${r.stderr || r.error}`);
  return r.stdout;
}
const lines0 = (s) => s.split('\0').filter(Boolean);

// ---------- 本地检查 ----------
function collectFiles() {
  const files = lines0(git('ls-files', '-z', '--', ...SITE));
  const problems = [];
  const known = new Set(files);

  for (const f of files) {
    const abs = path.join(ROOT, f);
    if (!fs.existsSync(abs)) problems.push(`${f}：git 里有，但磁盘上已被删除`);
    else if (fs.statSync(abs).size > MAX_FILE) problems.push(`${f}：超过 25 MB，Cloudflare 不收`);
  }

  // 大小写也要完全一致：Windows 不区分，Cloudflare 区分
  const need = (target, from) => {
    if (known.has(target)) return;
    const near = files.find((f) => f.toLowerCase() === target.toLowerCase());
    const why = near ? `大小写不一致，实际是 ${near}`
      : fs.existsSync(path.join(ROOT, target)) ? '文件在，但还没有 git add'
      : '文件不存在';
    problems.push(`${from} 引用了 ${target}：${why}`);
  };

  for (const manifest of ['slides.js', 'cases.js']) {
    const sandbox = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(ROOT, manifest), 'utf8'), sandbox);
    const list = sandbox.window.SLIDES || [];
    if (!list.length) problems.push(`${manifest}：清单是空的`);
    for (const item of list) need(`slides/${item.file}`, manifest);
  }

  for (const f of files.filter((x) => /\.(html|css)$/.test(x) && fs.existsSync(path.join(ROOT, x)))) {
    const text = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
    const re = f.endsWith('.css') ? /url\(\s*['"]?([^'")]+)/g : /\b(?:src|href)="([^"]+)"/g;
    for (const [, ref] of text.matchAll(re)) {
      if (/^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(ref)) continue; // 外链、data:、页内锚点
      const clean = decodeURIComponent(ref.split(/[?#]/)[0]);
      need(path.posix.normalize(path.posix.join(path.posix.dirname(f), clean)), f);
    }
  }

  if (problems.length) {
    throw new DeployError(`检查没通过，未上传：\n${problems.map((p) => `  ✗ ${p}`).join('\n')}`);
  }

  const untracked = lines0(git('ls-files', '-z', '--others', '--exclude-standard', '--', ...SITE));
  if (untracked.length) {
    console.log(`! 这些文件没有 git add，不会上传：\n${untracked.map((f) => `    ${f}`).join('\n')}`);
  }
  return files;
}

// ---------- wrangler ----------
// 直接用 node 跑 npx-cli.js，不经过 shell，避免提交说明里的特殊字符被当成命令
function wrangler(args, { cwd, inherit = false }) {
  const npxCli = path.join(path.dirname(process.execPath), 'node_modules', 'npm', 'bin', 'npx-cli.js');
  const [cmd, pre] = fs.existsSync(npxCli) ? [process.execPath, [npxCli]] : ['npx', []];
  // --prefer-offline：版本已固定，有缓存就不再联网查，每次启动能省十几秒
  const r = spawnSync(cmd, [...pre, '--yes', '--prefer-offline', WRANGLER, ...args], {
    cwd,
    encoding: 'utf8',
    stdio: inherit ? 'inherit' : ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, WRANGLER_HIDE_BANNER: 'true' },
  });
  if (r.error) throw new DeployError(`无法运行 wrangler：${r.error.message}`);
  return { ok: r.status === 0, out: `${r.stdout || ''}${r.stderr || ''}` };
}

// 从项目列表里找网址。网址不一定等于项目名（重名时 Cloudflare 会加后缀），所以不能自己拼
function findUrl(listOutput) {
  const row = listOutput.split('\n').map((l) => l.split('│').map((c) => c.trim())).find((c) => c[1] === PROJECT);
  const domain = row?.[2].split(',').map((d) => d.trim()).find((d) => d.endsWith('.pages.dev'));
  return domain && `https://${domain}`;
}

// 确保已登录、项目已存在，返回网址
function ensureProject(cwd) {
  const list = () => wrangler(['pages', 'project', 'list'], { cwd });
  let r = list();
  if (!r.ok && /CLOUDFLARE_API_TOKEN|not authenticated|not logged in|Authentication error|wrangler login/i.test(r.out)) {
    console.log('需要登录 Cloudflare，正在打开浏览器……');
    if (!wrangler(['login'], { cwd, inherit: true }).ok) throw new DeployError('登录没有完成。');
    r = list();
  }
  if (!r.ok) throw new DeployError(`读取 Cloudflare 项目列表失败：\n${r.out}`);
  if (findUrl(r.out)) return findUrl(r.out);

  console.log(`首次部署，创建项目 ${PROJECT}……`);
  // --force：建经典 Pages 项目（*.pages.dev）。不加的话新版 wrangler 会转去建 Workers（*.workers.dev）
  const c = wrangler(['pages', 'project', 'create', PROJECT, '--production-branch', BRANCH, '--force'], { cwd });
  if (!c.ok) throw new DeployError(`创建项目失败：\n${c.out}`);
  r = list();
  if (!findUrl(r.out)) throw new DeployError(`项目已创建，但没查到网址：\n${r.out}`);
  return findUrl(r.out);
}

// ---------- 线上验证 ----------
const get = (url, method = 'GET') => fetch(url, { method, signal: AbortSignal.timeout(10_000) });

async function verify(base, files, version) {
  // 首次部署时新网址要等一会儿才生效
  const deadline = Date.now() + 60_000;
  let last = '';
  for (;;) {
    try {
      const r = await get(`${base}/version.txt?t=${Date.now()}`);
      const body = await r.text();
      if (r.ok && body === version) break;
      last = r.ok ? '线上还是旧版本' : `HTTP ${r.status}`;
    } catch (e) { last = e.cause?.code || e.message; }
    if (Date.now() > deadline) return [`${base}：等了 1 分钟仍未就绪（${last}）`];
    await new Promise((res) => setTimeout(res, 3000));
  }

  const bad = [];
  const queue = [...files];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let f; (f = queue.shift());) {
      let err = '';
      for (let i = 0; i < 3; i++) {
        try {
          const r = await get(`${base}/${f.split('/').map(encodeURIComponent).join('/')}`, 'HEAD');
          err = r.ok ? '' : `HTTP ${r.status}`;
        } catch (e) { err = e.cause?.code || e.message; }
        if (!err) break;
      }
      if (err) bad.push(`${f}：${err}`);
    }
  }));
  return bad;
}

// ---------- 主流程 ----------
async function main() {
  const files = collectFiles();
  console.log(`✓ 检查通过，共 ${files.length} 个文件`);
  if (process.argv.includes('--check')) return;

  const commit = git('rev-parse', 'HEAD').trim();
  const subject = git('log', '-1', '--format=%s').trim();
  const dirty = git('status', '--porcelain', '--untracked-files=no', '--', ...SITE).trim() !== '';
  if (dirty) console.log('! 有还没提交的修改，会按磁盘上的当前内容上传');

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'guard-our-family-'));
  try {
    const dist = path.join(tmp, 'dist');
    for (const f of files) {
      fs.mkdirSync(path.dirname(path.join(dist, f)), { recursive: true });
      fs.copyFileSync(path.join(ROOT, f), path.join(dist, f));
    }
    // 没有 404.html 时，Cloudflare 会对任何不存在的地址都返回首页，缺页就发现不了
    fs.writeFileSync(path.join(dist, '404.html'), NOT_FOUND_PAGE);
    const version = `${commit.slice(0, 7)}${dirty ? '+' : ''} ${new Date().toISOString()}\n`;
    fs.writeFileSync(path.join(dist, 'version.txt'), version);

    const base = ensureProject(tmp);
    console.log('正在上传……');
    const d = wrangler(['pages', 'deploy', dist, '--project-name', PROJECT, '--branch', BRANCH,
      '--commit-hash', commit, '--commit-message', subject, `--commit-dirty=${dirty}`], { cwd: tmp, inherit: true });
    if (!d.ok) throw new DeployError('上传失败，原因见上面的输出。');

    console.log('正在验证线上页面……');
    const bad = await verify(base, files, version);
    if (bad.length) {
      throw new DeployError(`已上传到 ${base}，但验证没通过：\n${bad.map((b) => `  ✗ ${b}`).join('\n')}`);
    }
    console.log(`\n✓ 部署完成，${files.length} 个文件线上都能打开\n  主课件：    ${base}/\n  真实案例库：${base}/cases`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main().catch((e) => {
  console.error(e instanceof DeployError ? `\n✗ ${e.message}` : e);
  process.exitCode = 1;
});
