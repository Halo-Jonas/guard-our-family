/* =========================================================================
   player.js — 放映外壳（index.html / cases.html 共用）
   外壳先加载一份页面清单（slides.js 或 cases.js，提供 window.SLIDES），
   再加载本文件。本文件负责：搭建界面、翻页、圆点、页码、缺页提示。
   —— 增删 / 排序页面只改清单文件，不用动这里。

   跳到某一页：
     地址后加 #页码（如 index.html#16），或 #文件名（如 cases.html#case-14-ebike-415.html）
     页面里的链接加 data-go（见 slide.js），点击即在放映里跳到那一页
   ========================================================================= */
(function () {
  var LIST = (window.SLIDES || []).slice();

  // 清单文件名（只用于提示文字）：取外壳里第一个不是 player.js 的脚本
  var manifest = 'slides.js';
  Array.prototype.some.call(document.scripts, function (s) {
    var src = s.getAttribute('src') || '';
    if (src && src.indexOf('player.js') < 0) { manifest = src.split('/').pop(); return true; }
    return false;
  });

  // ---------- 搭建界面 ----------
  document.body.insertAdjacentHTML('beforeend',
    '<iframe id="stage" title="幻灯片" src="about:blank"></iframe>' +
    // 缺页提示：某页文件被删、但清单里还留着那一行时显示
    '<div id="missOverlay">' +
      '<div class="t">这一页暂时打不开</div>' +
      '<div>找不到文件 <b id="missFile"></b></div>' +
      '<div class="d">如果是有意删除，请到 <b>' + manifest + '</b> 里把对应那一行也删掉，这个提示就会消失，其余页面不受影响。</div>' +
    '</div>' +
    '<button class="nav-btn prev" id="prevBtn" aria-label="上一页">‹</button>' +
    '<button class="nav-btn next" id="nextBtn" aria-label="下一页">›</button>' +
    '<div class="dots" id="dots"></div>' +
    '<div class="page-num" id="pageNum"></div>' +
    '<div class="hint">← → 键翻页 · 手机可左右滑</div>' +
    '<div id="empty">' +
      '<div>还没有可显示的页面。</div>' +
      '<div>请检查 <b>' + manifest + '</b> 里的清单，或往 <b>slides/</b> 里添加页面。</div>' +
    '</div>');

  var stage       = document.getElementById('stage');
  var prevBtn     = document.getElementById('prevBtn');
  var nextBtn     = document.getElementById('nextBtn');
  var dotsWrap    = document.getElementById('dots');
  var pageNum     = document.getElementById('pageNum');
  var emptyEl     = document.getElementById('empty');
  var missOverlay = document.getElementById('missOverlay');
  var missFile    = document.getElementById('missFile');

  var idx = 0;
  var pageLoaded = false;   // 当前页是否已「报到」
  var missTimer = null;     // 缺页检测计时器
  // 等多久没「报到」才算缺页：本地双击很快；放到网上要给慢网络留时间，否则会误报
  var MISS_DELAY = location.protocol === 'file:' ? 500 : 10000;

  // 地址里的 #3 或 #case-xx.html → 第几页（找不到返回 -1）
  function indexFromHash() {
    var h = decodeURIComponent((location.hash || '').replace('#', ''));
    if (!h) return -1;
    if (/^\d+$/.test(h)) { var n = parseInt(h, 10); return (n >= 1 && n <= LIST.length) ? n - 1 : -1; }
    return indexOfFile(h);
  }
  function indexOfFile(file) {
    file = String(file).split('/').pop();
    for (var i = 0; i < LIST.length; i++) if (LIST[i].file === file) return i;
    return -1;
  }

  if (!LIST.length) {
    // 没有任何页面：显示友好提示，隐藏控件
    emptyEl.style.display = 'flex';
    prevBtn.style.display = nextBtn.style.display = dotsWrap.style.display = pageNum.style.display = 'none';
    return;
  }
  buildDots();
  go(Math.max(0, indexFromHash()));

  function buildDots() {
    dotsWrap.innerHTML = '';
    LIST.forEach(function (item, i) {
      var b = document.createElement('button');
      b.className = 'dot';
      b.setAttribute('aria-label', (i + 1) + ' ' + (item.title || ''));
      b.title = (i + 1) + '. ' + (item.title || '');
      b.addEventListener('click', function () { go(i); });
      dotsWrap.appendChild(b);
    });
  }

  function go(n) {
    idx = Math.max(0, Math.min(LIST.length - 1, n));
    missOverlay.style.display = 'none';       // 先藏起「缺页」提示
    document.body.classList.remove('zoomed');
    pageLoaded = false;
    stage.src = 'slides/' + LIST[idx].file;   // iframe 导航（file:// 下也可用）
    Array.prototype.forEach.call(dotsWrap.children, function (d, i) {
      d.classList.toggle('active', i === idx);
    });
    prevBtn.disabled = (idx === 0);
    nextBtn.disabled = (idx === LIST.length - 1);
    pageNum.textContent = (idx + 1) + ' / ' + LIST.length;
    try { history.replaceState(null, '', '#' + (idx + 1)); } catch (e) {}
    // 容错：正常页面会通过 slide.js 向外层「报到」。
    // 若一小段时间内没收到报到，说明这一页文件多半被删了 —— 显示友好提示，
    // 而不是浏览器那个破图标。（清单里删掉对应行即可让提示消失。）
    var expect = idx;
    clearTimeout(missTimer);
    missTimer = setTimeout(function () {
      if (!pageLoaded && idx === expect) {
        missFile.textContent = 'slides/' + (LIST[idx].file || '?');
        missOverlay.style.display = 'flex';
      }
    }, MISS_DELAY);
  }
  function next() { if (idx < LIST.length - 1) go(idx + 1); }
  function prev() { if (idx > 0) go(idx - 1); }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  // 手动改地址里的 #（如 #5 或 #case-xx.html）也能跳
  window.addEventListener('hashchange', function () {
    var n = indexFromHash();
    if (n >= 0 && n !== idx) go(n);
  });

  // 外壳自己的键盘（当焦点在外壳而非 iframe 内时）
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { next(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { prev(); e.preventDefault(); }
    else if (e.key === 'Home') { go(0); }
    else if (e.key === 'End') { go(LIST.length - 1); }
  });

  // 接收来自子页面（iframe 内）转发的操作
  window.addEventListener('message', function (e) {
    var m = e.data || {};
    if (m.__slideLoaded) {          // 页面报到成功
      pageLoaded = true;
      missOverlay.style.display = 'none';
      return;
    }
    if (m.__slideZoom !== undefined) {       // 页面里正在放大看图：收起箭头、圆点，免得挡住
      document.body.classList.toggle('zoomed', !!m.__slideZoom);
      return;
    }
    if (m.__slideGoFile) {          // 页面里的 data-go 链接：跳到指定文件那一页
      var n = indexOfFile(m.__slideGoFile);
      if (n >= 0) go(n);
      return;
    }
    var d = m.__slideNav;
    if (!d) return;
    if (d === 'next') next();
    else if (d === 'prev') prev();
    else if (d === 'first') go(0);
    else if (d === 'last') go(LIST.length - 1);
  });

  // 外壳自身的触摸滑动（点在按钮/圆点以外的区域）
  var tsX = 0, tsY = 0;
  document.addEventListener('touchstart', function (e) {
    tsX = e.changedTouches[0].clientX; tsY = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    var dx = e.changedTouches[0].clientX - tsX, dy = e.changedTouches[0].clientY - tsY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { dx < 0 ? next() : prev(); }
  }, { passive: true });

  // 外壳滚轮翻页（防抖）
  var wheelLock = false;
  window.addEventListener('wheel', function (e) {
    if (wheelLock) return;
    if (Math.abs(e.deltaY) < 30 && Math.abs(e.deltaX) < 30) return;
    wheelLock = true;
    (e.deltaY > 0 || e.deltaX > 0) ? next() : prev();
    setTimeout(function () { wheelLock = false; }, 600);
  }, { passive: true });
})();
