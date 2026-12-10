// Normandy — Chapter Zero: responsive web shell.
// This shell handles layout, loading state, browser checks and touch controls.
// The UE 5.9 Wasm build (Web/Build/) is loaded by the engine's own loader when present;
// until then the shell shows the loading screen and a clear fallback message.
(function () {
  var isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  var isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
  var hint = document.getElementById('browserHint');
  var bar = document.getElementById('progressBar');
  var text = document.getElementById('loadingText');
  var startBtn = document.getElementById('startBtn');
  var touchControls = document.getElementById('touchControls');

  if (isSafari) {
    hint.textContent = '提醒：UE 5.9 網頁版不支援 Safari / iOS，請用 Chrome / Edge on Windows 遊玩。';
  } else if (isTouch) {
    hint.textContent = '手機建議橫式全螢幕遊玩，左搖桿移動，右側拖曳瞄準。';
  } else {
    hint.textContent = '電腦建議用 Chrome / Edge，WASD 移動，滑鼠瞄準。';
  }

  if (isTouch) {
    touchControls.hidden = false;
  }

  // Fake progress until the real UE loader reports progress.
  // Replace this with the UE Web loader's progress callback when Web/Build/ exists.
  var progress = 0;
  var timer = setInterval(function () {
    progress = Math.min(100, progress + 8);
    bar.style.width = progress + '%';
    if (progress < 100) {
      text.textContent = '正在載入灘頭… ' + progress + '%';
    } else {
      clearInterval(timer);
      text.textContent = 'UE 網頁成品尚未放進 Web/Build/，先看操作說明，成品打包好會在這裡載入。';
    }
  }, 180);

  startBtn.addEventListener('click', function () {
    document.getElementById('loading').style.display = 'none';
    if (document.documentElement.requestFullscreen && isTouch) {
      document.documentElement.requestFullscreen().catch(function () {});
    }
  });

  // Minimal joystick: reports x/y in [-1, 1]. Wire to UE input when the build lands.
  var joy = document.getElementById('joystick');
  var stick = document.getElementById('stick');
  var dragging = false;
  function moveStick(e) {
    var r = joy.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    var dx = Math.max(-1, Math.min(1, (e.clientX - cx) / (r.width / 2)));
    var dy = Math.max(-1, Math.min(1, (e.clientY - cy) / (r.height / 2)));
    stick.style.left = (32 + dx * 32) + 'px';
    stick.style.top = (32 + dy * 32) + 'px';
    window.__normandyMove = { x: dx, y: dy };
  }
  joy.addEventListener('pointerdown', function (e) { dragging = true; moveStick(e); });
  window.addEventListener('pointermove', function (e) { if (dragging) moveStick(e); });
  window.addEventListener('pointerup', function () {
    dragging = false;
    stick.style.left = '32px'; stick.style.top = '32px';
    window.__normandyMove = { x: 0, y: 0 };
  });

  document.querySelectorAll('#touchControls [data-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      window.__normandyAction = btn.getAttribute('data-action');
    });
  });
})();
