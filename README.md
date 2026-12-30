# 守护家人 · Guard Our Family

## 👉 [点这里直接在线看](https://guard-our-family.pages.dev/)

不用下载、不用安装，手机和电脑都能打开：

- **主课件**（一节完整的课）：<https://guard-our-family.pages.dev/>
- **真实案例库**（18 个真实诈骗 / 谣言案例）：<https://guard-our-family.pages.dev/cases>

网页打不开，或者现场没有网络时，可以[下载压缩包](https://github.com/Halo-Jonas/guard-our-family/archive/refs/heads/main.zip)，解压后双击 `index.html` 离线看。

---

> 一份面向**中老年人**的**反诈骗 · 反谣言科普幻灯片**。手绘绘本风格，配吉祥物「查查爷爷」带讲，含「点击揭晓」互动练习。**纯静态、零依赖，下载后双击 `index.html` 即可离线放映。**
>
> 关键词：反诈骗科普 · 老年人防骗 · 假消息识别 · 媒体素养 · anti-scam · anti-fraud · elderly · misinformation · media-literacy

面对越来越逼真的骗术（AI 生成的假新闻、换脸视频、拟声电话……），我们最想守护的，往往是家里那几位不太懂技术的长辈。这个项目把「怎么识别、怎么应对」做成**看得懂、坐得住、能上手练**的科普幻灯片——给爸妈看，也方便志愿者、社区、老年大学拿去讲。

当前这一份聚焦**「假消息 / 谣言」的识别**（含常见诈骗话术），核心口诀是 **停 · 看 · 查 · 问 · 不转**。往后会陆续补充更多反诈主题（如 AI 换脸视频、拟声电话冒充亲友等）。

> 核心理念：不要求人人立刻辨别真假，而是养成一个安全习惯——**看不准没关系，先不转就赢了一半。**

---

## 🚀 怎么用（给观众 / 讲解者）

**在线看**：直接打开 <https://guard-our-family.pages.dev/>，发给家人、发到群里都行。

**离线看**：下载整个文件夹，双击 `index.html` 就能像放映一样使用，无需联网、无需安装任何东西。

项目里有两份可以放映的课件，用的是同一套播放器：

| 双击打开（或点击在线看） | 是什么 | 适合 |
|---|---|---|
| [`index.html`](https://guard-our-family.pages.dev/) | **主课件**（33 页）：套路 → 查证方法 → 口诀 → 练习 → 4 个精选真实案例 → 收尾 | 一节完整的课 |
| [`cases.html`](https://guard-our-family.pages.dev/cases) | **真实案例库**（22 页）：18 个真实诈骗 / 谣言案例，都附核实出处，第一页是分类目录 | 讲完主课件后按需挑着讲，或单独办一场「案例分享」 |

- **翻页**：点屏幕两侧的大圆箭头 `‹ ›`；或按键盘 `←` `→`；手机上左右滑动；底部小圆点可直接跳到某页。
- **练习题**：练习页上点橙色「👆 点我看破绽」按钮，答案才展开——适合现场先让大家猜、再揭晓；再点一次可以收起答案，回到题目。
- **看不清截图上的字**：直接点图（或点图右下角的「🔍 放大」），点哪里就放大哪里；按住拖动看别的地方，`＋` `－` 继续放大缩小，手机上两指捏合也行。再点一下图、点「关闭」或按 `Esc` 回到原页。
- **全屏放映**：按 `F11`（Windows）效果最好。版面按 **16:9 宽屏**设计，笔记本、电视、投影上会整体等比缩放，字的比例不变；手机竖着拿会自动变成单栏、可上下滑动。
- 想直接看某一页：地址后面加 `#页码` 或 `#文件名`，例如 `index.html#16`、`cases.html#case-14-ebike-415.html`；在线版也一样，例如 <https://guard-our-family.pages.dev/cases#case-10a-un-xiongan.html>。
- 案例库第一页是**目录**：点案例名直接跳过去，讲完按 `Home` 键回到目录。
- 两份课件可以互相跳转：主课件最后一页点「📚 看更多真实案例」进案例库，案例库目录页点「↩ 回到主课件」回来。

> 也可以只打开某一页单独看：`slides/` 里每个 HTML 都能独立双击打开。

---

## 🧩 项目结构

```
guard-our-family/
├── index.html          ← 主课件外壳：双击这个启动
├── slides.js           ← 主课件的【页面清单】，增删/排序页面只改这里
├── cases.html          ← 真实案例库外壳：双击这个启动
├── cases.js            ← 案例库的【页面清单】
├── assets/
│   ├── style.css       ← 所有页面共用的样式（改配色/字号就改这里，全局生效）
│   ├── slide.js        ← 每页都引入的小助手（点击揭晓、点图放大、在外壳里转发键盘/滑动/目录跳转）
│   ├── player.js       ← 播放器：翻页、圆点、页码、缺页提示（两个外壳共用）
│   └── player.css      ← 播放器外壳的样式
├── slides/             ← 一页一个 HTML，可单独打开
│   ├── 01-cover.html … 26-closing.html   ← 主课件正文
│   ├── case-00-index.html                ← 案例库目录
│   ├── case-01-*.html … case-17-*.html   ← 真实案例（主课件和案例库都能引用）
│   └── case-99-summary.html              ← 真实案例小结
├── images/             ← 插图（AI 生成，提示词见文末）+ 真实案例截图（case_*.jpg，已打码，出处见文末）
├── scripts/
│   └── deploy.mjs      ← 一键部署到 Cloudflare Pages
├── LICENSE             ← MIT 许可
└── README.md           ← 就是本文件
```

### 为什么这样设计？（可维护 / 可共享）

- **一页一个文件**：每个 `slides/*.html` 都是**完整独立**的网页，只引用共用样式，**不依赖任何其它页面**。所以随便删掉某几页，其余页面都照常工作。
- **清单与内容分离**：页面的顺序和启用与否，全部集中在清单文件里（主课件 `slides.js`、案例库 `cases.js`）。同一个页面可以同时出现在两份清单里；增删改排序只动一行，不用碰播放器逻辑。
- **样式单一来源**：所有视觉风格集中在 `assets/style.css`。改一次，全部页面统一变。
- **纯静态、零依赖**：没有框架、不用打包、不用服务器。任何人下载 zip、双击即用，也方便放到 GitHub Pages。

---

## 🛠️ 怎么维护（给协作者）

### ✏️ 改某一页的文字 / 图片
直接编辑 `slides/` 下对应的 HTML 文件即可（可双击单独打开预览）。找页很方便——文件名和 `slides.js` 里的标题都能对上。

### ➕ 加一页
1. 复制一个现成的 `slides/xx-*.html` 当模板，改成你的内容，存成新文件（建议延续 `编号-名字.html` 命名，如 `27-new-topic.html`；真实案例用 `case-编号-名字.html`，如 `case-02-xxx.html`）。
2. 打开 `slides.js`，在数组里想要的位置**加一行**：
   ```js
   { file: "27-new-topic.html", title: "新话题标题" },
   ```
3. 完成。刷新 `index.html` 就能看到。

> 页面模板骨架（复制即用）：
> ```html
> <!DOCTYPE html>
> <html lang="zh-CN">
> <head>
> <meta charset="UTF-8">
> <meta name="viewport" content="width=device-width, initial-scale=1.0">
> <title>新页标题 · 假消息判断指南</title>
> <link rel="stylesheet" href="../assets/style.css">
> </head>
> <body>
>   <section class="slide">
>     <img class="mini-mascot" src="../images/mascot.png" alt="查查爷爷">
>     <div class="slide-inner">
>       <header class="head">
>         <span class="kicker">小标签</span>
>         <h2>大标题（17 个字以内，一行放得下）</h2>
>       </header>
>       <div class="two-col" style="--cols:1fr 1fr">   <!-- 左右比例可调 -->
>         <div class="col-text"> … 文字 … </div>
>         <div class="figure"><img src="../images/xxx.jpg" alt="图片说明"></div>
>       </div>
>     </div>
>   </section>
> <script src="../assets/slide.js"></script>
> </body>
> </html>
> ```

### ➖ 删一页（推荐做法）
打开 `slides.js`（案例库是 `cases.js`），把那一行**删掉**（或前面加 `//` 注释掉）即可。这一页就从放映里消失，其余页面完全不受影响。
> 也可以顺手把 `slides/` 里对应的 HTML 文件删掉。**万一忘了删文件、也不影响**——但如果反过来只删了文件、`slides.js` 里还留着那一行，放映到该页时会显示一个友好的「这一页暂时打不开」提示，跟着提示把清单里那行删掉就好。

### 📸 加一个真实案例
1. **先打码再入库**：截图里的车牌、姓名、昵称、头像、手机号、身份证号、**二维码**（防止观众现场扫码中招）一律遮挡。
2. **核实后再上墙**：写进幻灯片的「真相」要有官方出处（警方通报、市场监管部门、中国互联网联合辟谣平台等），并亲自打开原文核对引文和数字。出处 URL 以 HTML 注释形式留在对应页面里，方便日后复查。
3. **挑模板**（复制后换图换字）：
   | 情况 | 模板 | 说明 |
   |---|---|---|
   | 竖版截图 | `case-11-retiree-pension.html` | 截图太大可在 `.shot` 上用 `style="--shot-h:34rem"` 调小 |
   | 横版截图 | `case-13-c7-license.html` | `.case` 加 `wide` |
   | 截图 + 揭晓后浮现「证据图」 | `case-16-old-fire-photo.html` | `.proof` 放旧照片 / 真通报等，位置用行内 style 调 |
   | 截图 + 红圈标注 | `case-01-honda-recall.html` | 干净版 + 同尺寸的红圈标注版 |
   | 只有新闻报道、没有截图 | `case-02-medical-insurance.html` | 左边「现场还原」的 `.bubble` 里**只放报道原文**，过程叙述放 `.aside` |
   > 截图放在 `.shot` 里就自动能点击放大，不用另外写代码。截图尽量用清晰的原图（宽 900px 以上），放大后字才不糊。
4. **登记**：在 `cases.js` 里加一行；再到 `slides/case-00-index.html` 目录里加一个链接（`<a href="文件名" data-go>`）。想放进主课件，就在 `slides.js` 里也加一行。
5. **题目要像真骗子说的话**：消息原文里不要提前露馅。例如扫码骗局，骗子只会说「扫码就能领」，不会一上来就说要身份证、银行卡——这些放到「破绽」里再讲。
6. 讲课时间不够？在清单里把不讲的案例那行注释掉即可，小结页不受影响。

### ↕️ 调整顺序
在 `slides.js`（或 `cases.js`）里上下挪动对应的行即可。

### 🎨 改配色 / 字号 / 整体风格
编辑 `assets/style.css`。顶部 `:root` 里是主色板（蓝、暖橙、红、绿等），改一处，全部页面统一生效。

**宽屏画布规则**（改版式前请先看）：整页是一块 `96rem × 54rem` 的 16:9 画布，`1rem` 随屏幕缩放（1080p 下 = 20px）。
- 尺寸一律写 `rem` / `em`，不要写 `px`、`vh`，这样在任何宽屏上版面都一样。
- **给老年人看，字要大**：标题 3.8rem，正文不小于 2rem（1080p 下 40px）；小标签 1.6rem 起；只有「出处」可以更小。
- 内容放不下时，**先删字、再调左右比例，不要缩小字号**。
- 左右各留 5.2rem 给翻页箭头，底部留 3.4rem 给圆点和页码。

> ⚠️ 小提示：浏览器对本地文件（`file://`）缓存较凶。改完 `slides.js` 或样式后如果没变化，按 `Ctrl+F5` 强制刷新，或关掉标签页重开。

---

## ☁️ 部署到 Cloudflare Pages（可选）

线上地址：<https://guard-our-family.pages.dev/>（案例库：<https://guard-our-family.pages.dev/cases>）

需要 Node.js 22.19 以上。改完内容、`git add` 之后，在项目根目录运行：

```bash
node scripts/deploy.mjs           # 检查 → 上传 → 验证线上每个文件都能打开
node scripts/deploy.mjs --check   # 只检查，不上传
```

- 第一次用或登录过期时，会自动打开浏览器登录 Cloudflare。
- **只上传 git 已跟踪的文件**，没 `git add` 的不会公开，运行时会列出来提醒。所以没打码的原图千万别 `git add`。
- 清单或页面里引用了不存在的文件、或文件名大小写对不上，会直接报错、不上传。
- 想部署到自己的账号、换个网址：先设环境变量 `CF_PAGES_PROJECT=你的项目名`。

---

## 📑 每页内容概要

### 主课件 `index.html`（共 33 页）

| # | 文件 | 内容 |
|---|------|------|
| 1 | `01-cover.html` | **封面**——标题 + 老两口举放大镜看手机，点题「先不转就赢了一半」 |
| 2 | `02-why-hard.html` | 为什么假消息越来越难认：AI 能造图造声、盖红章 |
| 3 | `03-six-tricks.html` | **六大套路总览**（一页速览，后面逐个展开） |
| 4 | `04-trick-authority.html` | 套路①**假借权威**——「某老院长说」到底是谁说 |
| 5 | `05-trick-photo.html` | 套路②**一图编故事**——图片只证明有这张图 |
| 6 | `06-trick-scare.html` | 套路③**危言耸听**——越吓人越要冷静 |
| 7 | `07-trick-forward.html` | 套路④**道德绑架转发**——「不转不是中国人」 |
| 8 | `08-trick-oldnews.html` | 套路⑤**旧闻翻新**——今天收到≠今天发生 |
| 9 | `09-trick-selling.html` | 套路⑥**最后卖货**——前面讲健康后面让付款 |
| 10 | `10-health-baseline.html` | 健康安全底线——停药换药拒绝就医，先别照做 |
| 11 | `11-ask-ai.html` | 用魔法打败魔法——让 AI 帮你查证 |
| 12 | `12-ai-prompt.html` | **可复制的 AI 核实提问**（大字卡片，方便照抄） |
| 13 | `13-recheck.html` | 问完 AI 再做三次检查（有没有给来源等） |
| 14 | `14-channels.html` | 官方辟谣渠道（微信谣言过滤器 / 联合辟谣平台） |
| 15 | `15-keywords.html` | 搜索时关键词怎么写 |
| 16 | `16-mantra.html` | **核心口诀：停 · 看 · 查 · 问 · 不转**（深色满页） |
| 17 | `17-rhyme.html` | 顺口溜（一吓人先别信…） |
| 18 | `18-quiz-demo.html` | 找茬**示范题**——带做一遍怎么找破绽 |
| 19 | `19-quiz-prize.html` | 练习①**中奖诈骗**（点击揭晓答案） |
| 20 | `20-quiz-impersonate.html` | 练习②**冒充子女要钱**（点击揭晓答案） |
| 21 | `21-quiz-qrcode.html` | 练习③**扫码领补贴**（点击揭晓答案） |
| 22 | `22-quiz-health.html` | 练习④**神药停西药**（点击揭晓答案） |
| 23 | `case-01-honda-recall.html` | 真实案例：**假冒车企召回短信**——网友真截图（已打码），揭晓后浮现 6 处红圈破绽 |
| 24 | `case-01b-honda-check.html` | 拆解：照抄真召回公告、真召回不发钱、看网址认真主人、三步核实 |
| 25 | `case-11-retiree-pension.html` | 真实案例：**「退休工资延迟发放，不晃脸认证无法调资」**群消息 |
| 26 | `case-12-ai-anchor.html` | 真实案例：**AI 伪造央视主持人卖「鱼油」**（其实是糖果标准） |
| 27 | `case-10a-un-xiongan.html` | 真实案例：**「联合国要搬到雄安新区」**网帖——揭晓后浮现 4 处红圈破绽（189+4+12=205 票，可会员国只有 193 个） |
| 28 | `case-10b-un-timeline.html` | 同一个谣言十年换了好几个地方：2015 起源 → 西安 → 成都 → 雄安 |
| 29 | `case-99-summary.html` | 真实案例小结——骗子三招 / 您的三步（停·查·问，96110）/ 黑屏就拔卡断网 |
| 30 | `23-more-drills.html` | 再练两条（真图配错地点 / 养生文卖货） |
| 31 | `24-six-steps.html` | 现场查一条的六步流程 |
| 32 | `25-bottom-line.html` | 最重要的底线——不确定就先不转 |
| 33 | `26-closing.html` | 结束语——不造谣、不信谣、不传谣 + 温馨全家福 + 「看更多真实案例」按钮（进案例库） |

### 真实案例库 `cases.html`（共 22 页）

第 1 页是分类目录，最后一页是小结。每个案例都是「先看原文 → 先想想 → 点我看破绽 → 结果和出处」。

| 分类 | 文件 | 案例 | 有截图 |
|---|---|---|---|
| 📞 诈骗电话·短信 | `case-01-honda-recall.html` + `case-01b-honda-check.html` | 假冒车企召回「统一赔偿 2800 元」 | ✅ 网友真截图 |
| | `case-02-medical-insurance.html` | 冒充医保局「取消扣费」——77 岁老人被要密码、装共享屏幕（甘肃敦煌） | 现场还原 |
| | `case-03-fake-police.html` | 冒充公安「安全账户」——「你涉嫌洗钱」、假逮捕令（湖北黄石） | 现场还原 |
| | `case-04-ai-voice.html` | AI 合成「孙子」声音——打伤同学要私了（湖北黄石） | 现场还原 |
| | `case-05-express-refund.html` | 快递破损「赔 35 元」——诱装远程控制软件（江苏南京） | 现场还原 |
| 📢 假通知·假政策 | `case-11-retiree-pension.html` | 「退休工资延迟发放，不晃脸认证无法调资」（吉林白山辟谣） | ✅ |
| | `case-08-gold-card.html` | 社保卡「金卡」、「2026 年度综合补贴」扫码领钱 | 现场还原 |
| | `case-09-health-rumor.html` | 「4 月 1 日起 70 岁以上老人就医新规」 | 现场还原 |
| | `case-13-c7-license.html` | 「老头乐」C7 驾照要试点 | ✅ |
| | `case-17-fake-police-notice.html` | 假冒简阳公安「警情通报：9 死 11 伤」——揭晓后浮现真通报 | ✅ |
| 🕰️ 旧闻翻新 | `case-10a-un-xiongan.html` | 「联合国要搬到雄安新区」（2026 年 12 月网帖）——票数加起来比会员国还多 | ✅ |
| | `case-10-un-move.html` + `case-10b-un-timeline.html` | 「联合国总部要迁至西安」（2019 年），以及这个谣言的十年时间线 | ✅ |
| | `case-16-old-fire-photo.html` | 「游仙区昨晚厂房大火」——揭晓后浮现 2022 年的原微博 | ✅ |
| | `case-14-ebike-415.html` | 「4·15 电动车淘汰赛，全国严查旧车」（配图还是 AI 生成的） | ✅ |
| 💰 骗钱套路 | `case-06-free-checkup.html` | 免费按摩、免费体检查出「大病」，每次 1~2 万（北京） | 现场还原 |
| | `case-07-online-soldier.html` | 网上「军人」带投资，损失 100.97 万（北京） | 现场还原 |
| 🤖 AI 造假 | `case-12-ai-anchor.html` | AI 伪造央视主持人卖「深海鱼油」 | ✅ |
| | `case-15-ai-quake-boy.html` | 西藏地震「废墟里的戴帽小男孩」——AI 生成；揭晓后浮现网友留言 | ✅ |

---

## 🎨 插图与生成提示词（gpt-image-2）

所有插图都是用 **Azure `gpt-image-2`**（第二批新图用 `gpt-image-2.6`）生成的，统一「暖色手绘绘本风、圆润粗线条、蓝白点缀、无文字」。

**画风统一的关键做法**：先生成吉祥物基准形象 `mascot.png`，之后每张图都把它作为**参考图**（`-i mascot.png`）传入，让「查查爷爷」在各页保持同一张脸、同一套蓝马甲。生成命令形如：

```bash
python generate_image.py "……提示词……" -i images/mascot.png -o images/xxx.png -q high -s 1536x1024
```

> 下面每条给的是提示词要点（英文原词生成效果最稳定）。想复刻或替换某张图，照着改即可。基准吉祥物 `mascot.png` 不带 `-i`、用 `1024x1024` 单独生成。

| 图片文件 | 用在 | 提示词要点（英文） |
|----------|------|-------------------|
| `mascot.png` | 吉祥物基准（全场复用） | Friendly elderly Chinese grandpa detective mascot, round reading glasses, kind smile, white hair & short beard, holding a big magnifying glass, soft blue vest over white shirt, rounded thick outlines, cozy picture-book style, blue-and-white accents, clean off-white background, no text, full body, centered |
| `cover.png` | 封面 | The same grandpa + a kind grandma on a cozy sofa, both leaning in looking curiously at a big smartphone, grandpa holding magnifying glass to the phone, warm living room, empty space upper area for title, wide, no text |
| `trick1_authority.png` | 第 3、4 页（六张套路图在第 3 页都有缩略图） | Fake-authority health rumor: a glowing phone shows a blurry faceless doctor avatar in white coat + a red official stamp, a big question mark where the doctor's name should be, a worried elder looks at it, no text |
| `trick2_photo.png` | 第 5 页 | "One photo, whole story made up": one innocent photo on a phone, around it several fake speech bubbles / identities (vacation, speech, chef, scientist, superhero) reusing the same picture, gently humorous, no text |
| `trick3_scare.png` | 第 6 页 | Scare tactics: a phone bursting with red exclamation marks, flames, shocked emoji; the calm grandpa mascot stands beside it unbothered, humorous contrast, no text |
| `trick4_forward.png` | 第 7 页 | Moral-kidnapping forwarding: a phone with many forwarding arrows spreading to green group-chat bubbles, guilt-tripping hearts / hooks, a gentle grandma hesitates with finger on chin, no text |
| `trick5_oldnews.png` | 第 8 页 | Old news repackaged: an old yellowed newspaper wrapped in shiny new gift wrapping with a red "today/urgent" ribbon, a wall calendar flipping through different years, dusty old papers nearby, no text |
| `trick6_selling.png` | 第 9 页 | Health article turning into a sales pitch: a long scroll—top has friendly health icons (heart, vegetables), bottom suddenly becomes an ad with supplement bottles, a QR code, a price tag; grandpa raises an eyebrow, no text |
| `health_line.png` | 第 10 页 | Health safety bottom-line: grandpa raises an open palm "stop" gesture protecting an elder; behind, a real doctor in white coat at a proper hospital, and a crossed-out sketchy salesman offering suspicious pills, reassuring, no text |
| `ask_ai.png` | 第 11 页 | Using AI to fact-check: grandpa holding a phone showing a friendly glowing AI robot with a checkmark + magnifying glass; a small thought bubble shows the AI can also be unsure; hopeful "magic vs magic" tone, no text |
| `channels.png` | 第 14 页 | Official rumor-debunking channels: grandpa pointing at a screen showing a trustworthy official verification site with a big blue shield + checkmark and a search bar, small official-building icons around, no text |
| `mantra_guide.png` | 第 16 页 | Grandpa as a cheerful guide giving a thumbs up, big warm smile, holding magnifying glass, soft sparkles, **empty space on the LEFT** for large text, no text |
| `exercise.png` | 第 18 页 | Spot-the-problem: grandpa using magnifying glass to inspect a suspicious chain message on a big phone, red circles highlighting the suspicious parts (faceless doctor, urgent clock, forwarding arrow), playful detective tone, no text |
| `quiz_prize.png` | 第 19 页 | Lottery-prize scam: a flashy "You Won!" phone screen with confetti, trophy, money bag, but a sneaky hook reaches out to grab a bank card; grandpa beside it looking skeptical, no text |
| `quiz_impersonate.png` | 第 20 页 | Impersonation scam: worried grandma holding a phone with an urgent money-asking chat; behind, a masked shadowy figure secretly puppeteering a "fake child", cautionary, no text |
| `quiz_qrcode.png` | 第 21 页 | Fake subsidy QR scam: grandpa raises an open "stop" palm; a dark-sleeved hand pushes forward a phone with a fake red seal + QR code as bait (gold coins, a red envelope, a fish hook hanging from the phone), a ringing alarm clock urging hurry, **no ID card or bank card**, no text |
| `quiz_health.png` | 第 22 页 | Miracle-cure scam: a sneaky salesman presenting a golden bottle of fake "miracle pills" and sweeping away real prescription medicine; grandpa shakes his head no and points to a trustworthy real doctor, no text |
| `ending.png` | 第 33 页 | Heartwarming closing: grandpa + grandma with their happy family (children & grandchildren) all smiling, a protective checkmark shield over the whole family, cozy warm tone, no text |
| `why_hard.jpg` | 第 2 页 | A cute toy-like robot runs a printing machine churning out convincing fakes (faceless doctor photo, newspaper, microphone, video clip, paper with red seal); grandpa & grandma puzzled by two nearly identical photos, no text |
| `ai_prompt.jpg` | 第 12 页（竖版 1024x1536） | Grandpa holds up a large phone and points at it; chat screen with one long message of six bullet lines and the friendly robot replying with a magnifying glass, no text |
| `recheck.jpg` | 第 13 页 | Grandpa checks an official document with his magnifying glass, robot on a phone stand beside him, pinboard with three cards (link, institution, highlighted line) being ticked off, no text |
| `keywords.jpg` | 第 15 页 | Grandpa at a desk typing in a tablet search bar; a long scroll of text boils down to three glowing keyword tiles (hospital, calendar, map pin), no text |
| `rhyme.jpg` | 第 17 页（方形 1280x1280） | Grandpa performs a Chinese clapper-talk (kuaiban) in a courtyard, elderly neighbours clapping along on small stools, musical notes, red lantern, no text |
| `drill_place.jpg` | 第 30 页（横幅 1536x768） | The very same photo shown twice as two polaroids with different map pins and calendar pages; grandpa spots the trick, no text |
| `drill_article.jpg` | 第 30 页（横幅 1536x768） | A professional-looking health article scroll that turns into a supplement advert at the end, a broken-link icon, grandpa points at the bottles, no text |
| `six_steps.jpg` | 第 31 页 | Grandpa teaches a warm community class; screen shows a path of six stepping stones to a green check shield, elderly students seen from behind, no text |
| `bottom_line.jpg` | 第 32 页 | Grandma calmly moves her finger away from the share button, grandpa gives a thumbs up, a soft golden shield around both, cosy evening living room, no text |

---

### 📸 真实案例截图（不是 AI 生成）

`images/case_*.jpg` 是真实流传的诈骗 / 谣言截图，用于公益科普中的介绍和评论：

| 图片 | 来源 | 本项目做的处理 |
|---|---|---|
| `case_honda_sms*.jpg` | 网友投稿（项目维护者提供） | 遮挡车牌、号码中间四位、诈骗二维码；标注版加 ①~⑥ 红圈 |
| `case_un_xiongan*.jpg` | 抖音网帖 2026-12-01（谣言原帖） | 裁掉发布者名字；标注版加 ①~④ 红圈 |
| `case_un_xian_moments.jpg` | 澎湃新闻 2019-08-01（转载上海网络辟谣，「假」字章为原图所加） | 裁掉底部带网名的评论 |
| `case_retiree_pension.jpg` | 「白山社会保险」「网信白山」，中国互联网联合辟谣平台 2026-01-15 | 无 |
| `case_ai_anchor.jpg` | 北京日报 2025-10-15（据央视新闻；「AI伪造广告」为原报道标注，人物形象系 AI 伪造） | 裁出竖屏画面 |
| `case_c7_license.jpg` | 中国互联网联合辟谣平台（今日辟谣 2025-11-24） | 模糊发布者头像、昵称 |
| `case_ebike_415.jpg` | 上海辟谣平台（解放日报）2026-04-16 | 无 |
| `case_ai_quake_boy.jpg`、`case_ai_quake_comments.jpg` | 新京报，中国互联网联合辟谣平台 2025-01-09（昵称头像原已打码） | 留言图裁剪 |
| `case_old_fire_post.jpg`、`case_old_fire_2022.jpg` | 四川互联网举报辟谣平台 2026-04-21；「绵阳消防」微博 2022-04-19（经央广网报道） | 模糊发布者头像、昵称；微博图裁剪 |
| `case_jianyang_fake.jpg`、`case_jianyang_real.jpg` | 成都网络辟谣 / 简阳市公安局，中国互联网联合辟谣平台 2026-12-09 | 模糊评论区头像、昵称 |

> ⚠️ 这些截图的著作权归原发布方所有，**不在本项目 MIT 许可范围内**。二次分发时请保留出处；如原发布方有异议，请联系删除。

---

## 📜 内容来源与许可

- 代码与文档采用 **[MIT 许可](LICENSE)**：可自由使用、修改、分发，包括商用，只需保留版权与许可声明。
- 文案基于《微信群假消息快速判断指南》整理改编，面向中老年读者做了口语化和互动化处理。
- 插图由 AI（gpt-image-2）生成；「真实案例」页的截图为真实流传的诈骗 / 谣言截图（已打码），来源见上表，不在 MIT 许可范围内。
- 真实案例的核实出处（每个页面的 HTML 注释里也有对应链接）：
  - 医保：[敦煌市融媒体中心（凤凰网甘肃）2026-05-25](https://gs.ifeng.com/c/8tOSce6FoHq) · 公安：[央视新闻（公安部刑侦局转发）2026-06-13](https://finance.sina.com.cn/wm/2026-06-13/doc-inichhar1469258.shtml) · AI 孙子：[湖北日报 2026-04-03](https://news.hubeidaily.net/mobile/c_5343735.html) · 快递：[南京市公安局 2026-03-09](https://gaj.nanjing.gov.cn/aqff/202603/t20260309_5801928.html)
  - 免费体检、军人投资：[公安部新闻发布会 2026-06-12](https://finance.sina.com.cn/wm/2026-06-12/doc-iniceccm3497943.shtml) · 社保卡金卡：[新华网（全国网络辟谣）2026-10-13](https://www.xinhuanet.com/government/20261013/a3a68b569cf34ef28720f69d5f5ad154/c.html) · 70 岁就医：[中国互联网联合辟谣平台 2026-03-31](https://www.piyao.org.cn/20260331/dc5a688db7bc4c39bbe7c427c359e13e/c.html)
  - 联合国总部搬迁：[中国互联网联合辟谣平台 2019-03-20](https://www.piyao.org.cn/2019-03/20/c_1210086848.htm) · [澎湃新闻 2019-08-01](https://m.thepaper.cn/newsDetail_forward_4061891) · [澎湃新闻 2019-08-18](https://m.thepaper.cn/newsDetail_forward_4195255) · [今日辟谣 2024-10-18（成都）](https://www.xiongan.gov.cn/2024-10/18/c_1212405483.htm) · 雄安版：[谣言原帖（抖音 2026-12-01）](https://www.douyin.com/note/7714205440045277289)、[「密迁雄安」网文（2025-02-28）](https://www.toutiao.com/article/7476102567978631699/)，对照[联合国官网（193 个会员国）](https://www.un.org/zh/about-us)、[《联合国宪章》第五章](https://www.un.org/zh/about-us/un-charter/chapter-5)；截至 2026-12-22 未查到官方针对雄安版的专门辟谣
  - 退休工资：[联合辟谣平台 2026-01-15](https://www.piyao.org.cn/20260114/d475ac4e095840d2868f7863c36ecfec/c.html) · AI 假主播：[北京市市场监管局 2025-10-16](https://scjgj.beijing.gov.cn/zwxx/scjgdt/202510/t20251016_4226645.html)、[北京日报 2025-10-15](https://news.bjd.com.cn/2025/10/15/11354110.shtml) · C7 驾照：[今日辟谣 2025-11-24](https://kfqgw.beijing.gov.cn/zwgkkfq/ztzl/qwpy/202511/t20251124_4302418.html)
  - 电动车：[上海辟谣平台 2026-04-16](https://m.jfdaily.com/wx/detail.do?id=1097571) · AI 地震男孩：[联合辟谣平台 2025-01-09](https://www.piyao.org.cn/20250109/f71d2e0ff091441c8541d0c58ce5354d/c.html) · 绵阳旧照片：[联合辟谣平台 2026-04-21](https://www.piyao.org.cn/20260420/38687a2b2ce54608a716ebbd645e59a4/c.html) · 简阳假通报：[联合辟谣平台 2026-12-09](https://www.piyao.org.cn/20261209/cca64446485f4b4eb29a81e9692dde20/c.html)
  - 车企召回：[市场监管总局召回公告（2025-06-30）](https://www.mee.gov.cn/ywgz/dqhjbh/ydyhjgl/jdcpfzh/202506/t20250630_1122197.shtml) · [市场监管总局防骗提醒（2026-11-17）](https://www.samr.gov.cn/xw/sj/art/2026/art_0d29e363e0924c82b61b1b1bb6ea6b1b.html) · [深圳市公安局通报（2026-12-11）](https://ga.sz.gov.cn/JMHD/YWZSK/XJGL_ZS/content/post_13107841.html)
- 特别欢迎用于社区科普、老年大学、家庭讲解等公益场景，也欢迎二次创作与再分享。
- 也欢迎贡献更多反诈主题（AI 换脸、拟声电话等）——沿用同一套播放器和绘本风格即可，做法见上方维护说明。

> **不造谣，不信谣，不传谣。守护自己，也守护家人和朋友。**
