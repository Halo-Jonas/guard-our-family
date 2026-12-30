/* =========================================================================
   slide.js — 每个 slides/*.html 页面都引入的小助手
   作用一：处理「👆 点我看破绽」按钮（放映、单独打开都有效）。
   作用二：真实截图（.shot）点一下就能放大看。
   作用三：当页面被嵌在 index.html / cases.html 的 iframe 里时，把键盘 / 滑动 / 滚轮
   操作转发给外层的播放器，这样在子页面上按方向键、划屏也能翻页。
   —— 这个文件不含任何“页面清单”，所以增删页面都不用动它。
   ========================================================================= */
(function () {
  // 点击揭晓：body 加 .revealed，答案、红圈标注、证据图一起出现；再点一次收回
  var btn = document.querySelector('.reveal-btn');
  if (btn) {
    var label = btn.textContent;
    btn.addEventListener('click', function () {
      var on = document.body.classList.toggle('revealed');
      btn.textContent = on ? '↩ 收起答案，再看一遍题目' : label;
    });
  }

  // ---------- 点图放大 ----------
  // 页面里每个 .shot（真实截图）都能点开看大图；揭晓前看干净版，揭晓后看红圈版，证据图（.proof）也能点。
  // 点图上哪里，就以哪里为中心放大。新增案例不用另外写代码。
  var zoomOpen = false;
  setupZoom();

  function setupZoom() {
    var shots = document.querySelectorAll('.shot');
    if (!shots.length) return;

    var START = 2, STEP = 1.4, MAX = 5;      // 倍数都是相对页面上那张图的大小
    var box, stage, big, tip, btnIn, btnOut, btnClose;
    var thumb = null, opener = null;         // 当前放大的是哪张图、从哪个按钮打开
    var scale = START, moved = false;

    Array.prototype.forEach.call(shots, function (shot) {
      var btn = addButton(shot);
      var proof = shot.querySelector('.proof');
      if (proof) { shot.classList.add('has-proof'); addButton(proof); }
      shot.addEventListener('click', function (e) {
        var on = document.body.classList.contains('revealed');
        var inProof = on && e.target.closest('.proof');
        var img = inProof ? inProof.querySelector('img')
                          : (on && shot.querySelector('img.marked')) || shot.querySelector('img');
        var byButton = e.target.closest('.zoom-btn');
        var r = img.getBoundingClientRect();
        // 点按钮（或用键盘）打开时从图的最上面看起
        open(img, byButton || btn, byButton ? .5 : (e.clientX - r.left) / r.width, byButton ? 0 : (e.clientY - r.top) / r.height);
      });
    });

    function addButton(parent) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'zoom-btn'; b.textContent = '🔍 放大';
      parent.appendChild(b);
      return b;
    }

    function build() {
      box = document.createElement('div');
      box.className = 'zoom'; box.hidden = true;
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', '放大看图');
      box.innerHTML =
        '<div class="zoom-bar">' +
          '<span class="zoom-tip">按住图拖一拖，看别的地方</span>' +
          '<button type="button" class="z-in">＋ 放大</button>' +
          '<button type="button" class="z-out">－ 缩小</button>' +
          '<button type="button" class="z-close">✕ 关闭</button>' +
        '</div>' +
        '<div class="zoom-stage"><img alt="" draggable="false"></div>';
      document.body.appendChild(box);
      stage = box.querySelector('.zoom-stage'); big = stage.querySelector('img'); tip = box.querySelector('.zoom-tip');
      btnIn = box.querySelector('.z-in'); btnOut = box.querySelector('.z-out'); btnClose = box.querySelector('.z-close');
      btnIn.addEventListener('click', function () { zoomTo(scale * STEP); });
      btnOut.addEventListener('click', function () { zoomTo(scale / STEP); });
      btnClose.addEventListener('click', close);

      // 鼠标按住拖动（手指拖动由浏览器自己滚动，不用管）
      var x0, y0, l0, t0, dragging = false;
      stage.addEventListener('pointerdown', function (e) {
        moved = false;
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        dragging = true; x0 = e.clientX; y0 = e.clientY; l0 = stage.scrollLeft; t0 = stage.scrollTop;
        stage.setPointerCapture(e.pointerId);
      });
      stage.addEventListener('pointermove', function (e) {
        if (!dragging) return;
        if (Math.abs(e.clientX - x0) + Math.abs(e.clientY - y0) > 6) moved = true;
        stage.scrollLeft = l0 - (e.clientX - x0); stage.scrollTop = t0 - (e.clientY - y0);
      });
      ['pointerup', 'pointercancel'].forEach(function (n) { stage.addEventListener(n, function () { dragging = false; }); });
      // 没有拖动、只是点了一下（图上或空白处）→ 关闭
      stage.addEventListener('click', function () { if (!moved) close(); });

      // 两指捏合缩放
      var d0 = 0, s0 = 1;
      function gap(t) { return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY); }
      stage.addEventListener('touchstart', function (e) { if (e.touches.length === 2) { d0 = gap(e.touches); s0 = scale; } }, { passive: true });
      stage.addEventListener('touchmove', function (e) {
        if (e.touches.length !== 2 || !d0) return;
        if (e.cancelable) e.preventDefault();
        var r = stage.getBoundingClientRect(), t = e.touches;
        zoomTo(s0 * gap(t) / d0, (t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top);
      }, { passive: false });

      window.addEventListener('resize', function () { if (zoomOpen) zoomTo(scale); });
    }

    // 整张图刚好放进屏幕时的倍数，也是能缩到的最小倍数
    function fitScale() {
      var w = thumb.offsetWidth, h = w * thumb.naturalHeight / thumb.naturalWidth;
      return Math.min(stage.clientWidth / w, stage.clientHeight / h);
    }
    // 缩放到 s 倍，并让 (cx, cy) 处（默认画面中心）的内容留在原位
    function zoomTo(s, cx, cy) {
      if (cx === undefined) { cx = stage.clientWidth / 2; cy = stage.clientHeight / 2; }
      place(s, (stage.scrollLeft + cx - big.offsetLeft) / big.offsetWidth, (stage.scrollTop + cy - big.offsetTop) / big.offsetHeight, cx, cy);
    }
    // 缩放到 s 倍，并把图上 (fx, fy)（0~1）那一点放到画面的 (cx, cy)
    function place(s, fx, fy, cx, cy) {
      var min = fitScale(), max = Math.max(MAX, min);
      scale = Math.max(min, Math.min(max, s));
      big.style.width = thumb.offsetWidth * scale + 'px';
      stage.scrollLeft = big.offsetLeft + fx * big.offsetWidth - cx;
      stage.scrollTop = big.offsetTop + fy * big.offsetHeight - cy;
      btnIn.disabled = scale >= max - .001;
      btnOut.disabled = scale <= min + .001;
      var fits = big.offsetWidth <= stage.clientWidth + 1 && big.offsetHeight <= stage.clientHeight + 1;
      stage.classList.toggle('fits', fits);
      tip.textContent = fits ? '点一下图，就能关闭' : '按住图拖一拖，看别的地方';
    }

    function open(img, from, fx, fy) {
      if (!box) build();
      thumb = img; opener = from;
      big.src = img.currentSrc || img.src; big.alt = img.alt;
      big.style.aspectRatio = img.naturalWidth + ' / ' + img.naturalHeight;
      box.hidden = false; setOpen(true);
      place(Math.max(START, fitScale()), fx, fy, stage.clientWidth / 2, stage.clientHeight / 2);
      btnClose.focus({ preventScroll: true });
    }
    function close() {
      box.hidden = true; setOpen(false);
      opener.focus({ preventScroll: true });
    }
    function setOpen(v) {
      zoomOpen = v;
      var page = document.querySelector('.slide');
      if (page) page.inert = v;              // 放大时，底下的页面不接受点击和 Tab
      // 告诉外层播放器：放大时先收起翻页箭头和圆点，免得挡住图
      if (window.parent !== window) { try { window.parent.postMessage({ __slideZoom: v }, '*'); } catch (e) {} }
    }

    document.addEventListener('keydown', function (e) {
      if (!zoomOpen || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Escape') close();
      else if (e.key === '+' || e.key === '=') zoomTo(scale * STEP);
      else if (e.key === '-') zoomTo(scale / STEP);
      else if (e.key === 'ArrowDown') stage.scrollTop += stage.clientHeight * .25;
      else if (e.key === 'ArrowUp') stage.scrollTop -= stage.clientHeight * .25;
      else return;
      e.preventDefault();
    });
  }

  // 是否嵌在别的页面里（即 index.html 的 iframe 中）
  var embedded = window.parent && window.parent !== window;
  if (!embedded) return; // 单独打开时，无需转发

  // 向外层「报到」：证明这一页真的加载成功了。
  // 外层据此判断某页是否缺失（缺失就不会收到报到）。
  try { window.parent.postMessage({ __slideLoaded: true }, '*'); } catch (e) {}

  function tell(dir) {
    // dir: 'next' | 'prev'
    try { window.parent.postMessage({ __slideNav: dir }, '*'); } catch (e) {}
  }

  // 键盘：方向键 / 空格 / PageUp/Down（看大图时 ← → 照样翻页；空格留给大图上的按钮）
  document.addEventListener('keydown', function (e) {
    if (zoomOpen && e.key === ' ') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { tell('next'); e.preventDefault(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { tell('prev'); e.preventDefault(); }
    else if (e.key === 'Home') { try { window.parent.postMessage({ __slideNav: 'first' }, '*'); } catch (x) {} }
    else if (e.key === 'End') { try { window.parent.postMessage({ __slideNav: 'last' }, '*'); } catch (x) {} }
  });

  // 触摸滑动（看大图时，滑动是在移动图片，不翻页）
  var tsX = 0, tsY = 0;
  document.addEventListener('touchstart', function (e) {
    tsX = e.changedTouches[0].clientX; tsY = e.changedTouches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (zoomOpen) return;
    var dx = e.changedTouches[0].clientX - tsX;
    var dy = e.changedTouches[0].clientY - tsY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { tell(dx < 0 ? 'next' : 'prev'); }
  }, { passive: true });

  // 鼠标滚轮（防抖交给外层）
  window.addEventListener('wheel', function (e) {
    if (zoomOpen) return;                    // 看大图时，滚轮是在上下移动图片
    if (Math.abs(e.deltaY) < 30 && Math.abs(e.deltaX) < 30) return;
    tell((e.deltaY > 0 || e.deltaX > 0) ? 'next' : 'prev');
  }, { passive: true });

  // 带 data-go 的链接（如目录页 <a href="case-xx.html" data-go>）：
  // 在放映里点击 → 让外层直接跳到那一页；单独打开页面时，链接照常打开那个文件。
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-go]');
    if (!a) return;
    e.preventDefault();
    try { window.parent.postMessage({ __slideGoFile: a.getAttribute('href') }, '*'); } catch (x) {}
  });
})();
