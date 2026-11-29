// ========== 全局迷你番茄钟（跨页面共享——单例计时器） ==========
(function() {
  var STORAGE_KEY = 'mini_pomodoro_state';
  var POS_KEY = 'mini_pomodoro_pos';
  var TIMER_INTERVAL = null;

  var style = document.createElement('style');
  style.textContent = `
    .mini-pomo-global { position:fixed;bottom:1.5rem;right:1.5rem;z-index:99995;
      background:var(--bg-glass,#ffffffdd);backdrop-filter:blur(16px);
      -webkit-backdrop-filter:blur(16px);border:1px solid var(--border,#e2e8f0);
      border-radius:1.2rem;padding:0.4rem 0.7rem;
      display:flex;align-items:center;gap:0.35rem;font-size:0.82rem;font-weight:600;
      color:var(--text-primary,#1e293b);box-shadow:0 2px 12px rgba(0,0,0,0.08);
      cursor:pointer;user-select:none;transition:all 0.3s;min-width:85px; }
    .mini-pomo-global:hover { transform:translateY(-2px);box-shadow:0 4px 20px rgba(0,0,0,0.12); }
    .mini-pomo-global.dragging{opacity:0.85;cursor:grabbing;transform:none;}
    .mini-pomo-global .mpg-icon{font-size:1.05rem;}
    .mini-pomo-global .mpg-course{font-size:0.7rem;color:var(--text-muted,#94a3b8);max-width:80px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
    .mini-pomo-global .mpg-time{font-variant-numeric:tabular-nums;letter-spacing:1px;}
    .mini-pomo-global.idle{opacity:0.75;}
    .mini-pomo-global.idle:hover{opacity:1;}
    .mini-pomo-global .mpg-close{margin-left:0.2rem;font-size:0.9rem;color:var(--text-muted,#94a3b8);
      background:none;border:none;cursor:pointer;padding:0 0.2rem;line-height:1;transition:color 0.2s;}
    .mini-pomo-global .mpg-close:hover{color:#ef4444;}
    .mpg-show{position:fixed;bottom:1.5rem;right:1.5rem;z-index:99995;
      width:32px;height:32px;border-radius:50%;
      background:var(--bg-glass,#ffffffdd);backdrop-filter:blur(12px);
      -webkit-backdrop-filter:blur(12px);border:1px solid var(--border,#e2e8f0);
      display:none;align-items:center;justify-content:center;cursor:pointer;
      font-size:0.9rem;box-shadow:0 2px 12px rgba(0,0,0,0.08);transition:all 0.3s;}
    .mpg-show:hover{transform:scale(1.1);}
    .mpg-popup{display:none;position:fixed;bottom:4.5rem;right:1.5rem;z-index:99996;
      background:var(--bg-card,#ffffff);backdrop-filter:blur(20px);
      -webkit-backdrop-filter:blur(20px);border:1px solid var(--border-hover,#cbd5e1);
      border-radius:1.2rem;padding:1rem;width:260px;
      box-shadow:0 8px 32px rgba(0,0,0,0.18); }
    .mpg-popup.active{display:block;animation:mpgPopIn 0.2s ease-out;}
    @keyframes mpgPopIn{from{opacity:0;transform:translateY(10px)scale(0.95);}to{opacity:1;transform:translateY(0)scale(1);}}
    .mpg-popup .mpg-header{display:flex;justify-content:space-between;align-items:center;
      margin-bottom:0.8rem;font-size:0.85rem;color:var(--text-secondary,#64748b);}
    .mpg-popup .mpg-time{text-align:center;font-size:2rem;font-weight:700;
      color:var(--text-primary,#1e293b);margin:0.5rem 0;font-variant-numeric:tabular-nums;}
    .mpg-popup .mpg-status{text-align:center;font-size:0.8rem;color:var(--text-muted,#94a3b8);margin-bottom:0.8rem;}
    .mpg-popup .mpg-link{text-align:center;}
    .mpg-popup .mpg-link a{color:var(--accent-primary,#6b7fd7);font-size:0.8rem;text-decoration:none;
      padding:0.4rem 1rem;border:1px solid var(--accent-primary,#6b7fd7);border-radius:999px;
      display:inline-block;transition:all 0.2s;}
    .mpg-popup .mpg-link a:hover{background:color-mix(in srgb,var(--accent-primary,#6b7fd7)12%,transparent);}
  `;
  document.head.appendChild(style);

  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  }

  function getState() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); } catch(e) { return null; }
  }

  function saveState(stateObj) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(stateObj)); } catch(e) {}
  }

  function savePosition(el) {
    try {
      var rect = el.getBoundingClientRect();
      localStorage.setItem(POS_KEY, JSON.stringify({ left: rect.left, top: rect.top }));
    } catch(e) {}
  }

  function restorePosition(el) {
    try {
      var pos = JSON.parse(localStorage.getItem(POS_KEY) || 'null');
      if (pos && pos.left !== undefined) {
        var rect = el.getBoundingClientRect();
        var maxLeft = window.innerWidth - rect.width;
        var maxTop = window.innerHeight - rect.height;
        var safeLeft = Math.max(0, Math.min(pos.left, maxLeft));
        var safeTop = Math.max(0, Math.min(pos.top, maxTop));
        el.style.right = 'auto'; el.style.bottom = 'auto';
        el.style.left = safeLeft + 'px'; el.style.top = safeTop + 'px';
      }
    } catch(e) {}
  }

  function stopGlobalTimer() {
    if (TIMER_INTERVAL) { clearInterval(TIMER_INTERVAL); TIMER_INTERVAL = null; }
  }

  function startGlobalTimer() {
    stopGlobalTimer();
    var state = getState();
    if (!state || state.state === 'idle') return;
    if (state.isPaused) {
      updateMini();
      updatePopup();
      return;
    }

    var adjusted = adjustTimeForElapsed(state);
    if (adjusted.state === 'idle') {
      saveState(adjusted);
      updateMini();
      updatePopup();
      return;
    }
    saveState(adjusted);

    TIMER_INTERVAL = setInterval(function() {
      var s = getState();
      if (!s || s.state === 'idle') { stopGlobalTimer(); updateMini(); updatePopup(); return; }

      s.seconds = Math.max(0, s.seconds - 1);
      s.lastTick = Date.now();

      if (s.seconds <= 0) {
        if (s.state === 'focusing') {
          s.state = 'shortBreak';
          s.seconds = s.breakTotal || 300;
          s.total = s.breakTotal || 300;
        } else {
          s.state = 'idle';
          s.seconds = s.focusTotal || 1500;
          s.total = s.focusTotal || 1500;
        }
        s.lastTick = Date.now();
      }
      saveState(s);
      updateMini();
      updatePopup();
    }, 1000);
  }

  function playPomodoroSound(type) {
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      var notes = type === 'focus' 
        ? [523.25, 659.25, 783.99, 1046.50]  // C5 E5 G5 C6 专注完成 - 明亮
        : [783.99, 659.25, 523.25];            // G5 E5 C5 休息完成 - 柔和下行
      var startTime = ctx.currentTime;
      notes.forEach(function(freq, i) {
        var osc = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.3, startTime + i * 0.18);
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + i * 0.18 + 0.4);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startTime + i * 0.18);
        osc.stop(startTime + i * 0.18 + 0.45);
      });
    } catch(e) { /* 静默处理浏览器不支持的情况 */ }
  }
    if (!state.lastTick) {
      state.lastTick = Date.now();
      return state;
    }
    if (state.isPaused) {
      state.lastTick = Date.now();
      return state;
    }
    var elapsed = Math.floor((Date.now() - state.lastTick) / 1000);
    if (elapsed <= 1) {
      state.lastTick = Date.now();
      return state;
    }
    state.seconds = Math.max(0, state.seconds - elapsed);
    state.lastTick = Date.now();

    if (state.seconds <= 0) {
      if (state.state === 'focusing') {
        playPomodoroSound('focus');
        state.state = 'shortBreak';
        state.seconds = state.breakTotal || 300;
        state.total = state.breakTotal || 300;
      } else {
        playPomodoroSound('break');
        state.state = 'idle';
        state.seconds = state.focusTotal || 1500;
        state.total = state.focusTotal || 1500;
      }
    }
    return state;
  }

  function createMini(callback) {
    if (document.getElementById('mpgMini')) return;
    var el = document.createElement('div');
    el.id = 'mpgMini';
    el.className = 'mini-pomo-global';
    el.title = '点击查看番茄钟状态';
    el.innerHTML = '<span class="mpg-icon">🍅</span><span class="mpg-time">--:--</span>' +
      '<button class="mpg-close" title="隐藏番茄钟">✕</button>';
    document.body.appendChild(el);

    el.addEventListener('click', function(e) {
      if (e.target.classList.contains('mpg-close')) return;
      if (callback) callback();
      togglePopup();
    });
    el.querySelector('.mpg-close').addEventListener('click', function(e) {
      e.stopPropagation();
      hideMini();
    });

    var dragging = false, startX, startY, startLeft, startTop;
    el.addEventListener('mousedown', function(e) {
      if (e.button !== 0 || e.target.classList.contains('mpg-close')) return;
      dragging = true; startX = e.clientX; startY = e.clientY;
      var rect = el.getBoundingClientRect();
      startLeft = rect.left; startTop = rect.top;
      el.classList.add('dragging'); e.preventDefault();
    });
    el.addEventListener('touchstart', function(e) {
      dragging = true; startX = e.touches[0].clientX; startY = e.touches[0].clientY;
      var rect = el.getBoundingClientRect();
      startLeft = rect.left; startTop = rect.top;
      el.classList.add('dragging');
    }, { passive: false });
    document.addEventListener('mousemove', function(e) {
      if (!dragging) return;
      var rect = el.getBoundingClientRect();
      var maxLeft = window.innerWidth - rect.width;
      var maxTop = window.innerHeight - rect.height;
      var newLeft = startLeft + e.clientX - startX;
      var newTop = startTop + e.clientY - startY;
      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newTop = Math.max(0, Math.min(newTop, maxTop));
      el.style.right = 'auto'; el.style.bottom = 'auto';
      el.style.left = newLeft + 'px';
      el.style.top = newTop + 'px';
    });
    document.addEventListener('touchmove', function(e) {
      if (!dragging) return;
      var rect = el.getBoundingClientRect();
      var maxLeft = window.innerWidth - rect.width;
      var maxTop = window.innerHeight - rect.height;
      var newLeft = startLeft + e.touches[0].clientX - startX;
      var newTop = startTop + e.touches[0].clientY - startY;
      newLeft = Math.max(0, Math.min(newLeft, maxLeft));
      newTop = Math.max(0, Math.min(newTop, maxTop));
      el.style.right = 'auto'; el.style.bottom = 'auto';
      el.style.left = newLeft + 'px';
      el.style.top = newTop + 'px';
    }, { passive: false });
    var endDrag = function() {
      dragging = false; el.classList.remove('dragging');
      savePosition(el);
    };
    document.addEventListener('mouseup', endDrag);
    document.addEventListener('touchend', endDrag);

    restorePosition(el);
    updateMini();

    var state = getState();
    if (state && state.state !== 'idle') {
      startGlobalTimer();
    }
    setInterval(function() {
      updateMini();
      var s = getState();
      if (s && s.state !== 'idle' && !TIMER_INTERVAL) {
        startGlobalTimer();
      }
    }, 1000);
  }

  function hideMini() {
    var el = document.getElementById('mpgMini');
    if (el) el.style.display = 'none';
    var popup = document.getElementById('mpgPopup');
    if (popup) popup.classList.remove('active');
    var showEl = document.getElementById('mpgShow');
    if (!showEl) {
      showEl = document.createElement('div');
      showEl.id = 'mpgShow';
      showEl.className = 'mpg-show';
      showEl.innerHTML = '🍅';
      showEl.title = '显示番茄钟';
      showEl.addEventListener('click', function() { showMini(); });
      document.body.appendChild(showEl);
    }
    showEl.style.display = 'flex';
  }

  function showMini() {
    var el = document.getElementById('mpgMini');
    if (el) el.style.display = 'flex';
    var showEl = document.getElementById('mpgShow');
    if (showEl) showEl.style.display = 'none';
    updateMini();
  }

  function togglePopup() {
    var popup = document.getElementById('mpgPopup');
    if (!popup) {
      popup = document.createElement('div');
      popup.id = 'mpgPopup';
      popup.className = 'mpg-popup';
      popup.innerHTML = '<div class="mpg-header"><span>🍅 番茄钟</span>' +
        '<button id="mpgPopupClose" style="background:none;border:none;cursor:pointer;font-size:1rem;color:var(--text-muted,#94a3b8);">✕</button></div>' +
        '<div class="mpg-time" id="mpgPopupTime">25:00</div>' +
        '<div class="mpg-status" id="mpgPopupStatus">准备专注</div>' +
        '<div class="mpg-course-info" id="mpgPopupCourse" style="text-align:center;font-size:0.75rem;color:var(--text-muted,#94a3b8);margin-top:-0.3rem;margin-bottom:0.5rem;"></div>' +
        '<div class="mpg-link"><a href="profile.html">打开个人中心管理番茄钟 →</a></div>';
      document.body.appendChild(popup);
      popup.querySelector('#mpgPopupClose').addEventListener('click', function(e) {
        e.stopPropagation(); popup.classList.remove('active');
      });
    }
    popup.classList.toggle('active');
    updatePopup();
  }

  function updatePopup() {
    var popup = document.getElementById('mpgPopup');
    if (!popup || !popup.classList.contains('active')) return;
    var state = getState();
    var timeEl = document.getElementById('mpgPopupTime');
    var statusEl = document.getElementById('mpgPopupStatus');
    var courseEl = document.getElementById('mpgPopupCourse');
    if (state) {
      if (state.state === 'idle') {
        if (timeEl) timeEl.textContent = formatTime(state.seconds || (state.focusTotal || 1500));
        if (statusEl) statusEl.textContent = '准备专注';
        if (courseEl) courseEl.textContent = state.courseName || '';
      } else if (state.state === 'focusing') {
        if (timeEl) timeEl.textContent = formatTime(state.seconds);
        if (statusEl) statusEl.textContent = state.isPaused ? '🍅 已暂停' : '🍅 专注中…';
        if (courseEl) courseEl.textContent = state.courseName ? '📖 ' + state.courseName : '';
      } else if (state.state === 'shortBreak') {
        if (timeEl) timeEl.textContent = formatTime(state.seconds);
        if (statusEl) statusEl.textContent = state.isPaused ? '☕ 已暂停' : '☕ 休息中…';
        if (courseEl) courseEl.textContent = state.courseName ? '📖 ' + state.courseName : '';
      }
    } else {
      if (timeEl) timeEl.textContent = '25:00';
      if (statusEl) statusEl.textContent = '前往个人中心设置番茄钟';
      if (courseEl) courseEl.textContent = '';
    }
  }

  function updateMini() {
    var el = document.getElementById('mpgMini');
    if (!el || el.style.display === 'none') return;
    var state = getState();
    var icon = el.querySelector('.mpg-icon');
    var time = el.querySelector('.mpg-time');
    var course = el.querySelector('.mpg-course');
    if (!course) {
      course = document.createElement('span');
      course.className = 'mpg-course';
      el.insertBefore(course, time);
    }
    if (state) {
      if (state.state === 'idle') {
        el.className = 'mini-pomo-global idle';
        if (icon) icon.textContent = '🍅';
        if (time) time.textContent = '点击开始';
        if (course) course.textContent = '';
        if (course) course.style.display = 'none';
      } else if (state.state === 'focusing') {
        el.className = 'mini-pomo-global';
        if (icon) icon.textContent = '🍅';
        if (time) time.textContent = formatTime(state.seconds);
        if (state.courseName) {
          if (course) { course.textContent = state.courseName; course.style.display = 'inline'; }
        } else {
          if (course) course.style.display = 'none';
        }
      } else if (state.state === 'shortBreak') {
        el.className = 'mini-pomo-global';
        if (icon) icon.textContent = '☕';
        if (time) time.textContent = formatTime(state.seconds);
        if (state.courseName) {
          if (course) { course.textContent = state.courseName; course.style.display = 'inline'; }
        } else {
          if (course) course.style.display = 'none';
        }
      }
    } else {
      el.className = 'mini-pomo-global idle';
      if (icon) icon.textContent = '🍅';
      if (time) time.textContent = '点击开始';
      if (course) { course.textContent = ''; course.style.display = 'none'; }
    }
  }

  setTimeout(function() { createMini(); }, 800);
})();