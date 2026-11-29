// ==================== 共享认证模块 ====================
// 提供登录弹窗、用户状态管理、Toast 通知
(function() {
  'use strict';

  const CURRENT_USER_KEY = 'cs_platform_current_user';
  const AVATAR_KEY = 'cs_platform_avatar';

  window.getCurrentUser = function() { return localStorage.getItem(CURRENT_USER_KEY); };
  window.clearCurrentUser = function() { localStorage.removeItem(CURRENT_USER_KEY); };
  window.setCurrentUser = function(name) { localStorage.setItem(CURRENT_USER_KEY, name); };

  // ========== Toast 通知 ==========
  window.showToast = function(msg, type) {
    type = type || 'info';
    var container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.textContent = msg;
    container.appendChild(toast);
    requestAnimationFrame(function() { toast.classList.add('show'); });
    setTimeout(function() {
      toast.classList.remove('show');
      setTimeout(function() { toast.remove(); }, 300);
    }, 2500);
  };

  // ========== 注入登录弹窗 HTML ==========
  function injectLoginModal() {
    if (document.getElementById('loginModal')) return;

    var modalHTML = '<div class="modal-overlay" id="loginModal">' +
      '<div class="modal login-modal">' +
        '<button class="close-btn" id="closeLoginModal">✕</button>' +
        '<h2>登录</h2>' +
        '<div class="login-tabs">' +
          '<span class="login-tab active" data-tab="sms">手机号登录</span>' +
          '<span class="login-tab" data-tab="password">密码登录</span>' +
        '</div>' +
        '<div id="smsForm">' +
          '<div class="sms-hint">⚠️ 当前为模拟环境，真实短信需接入后端服务</div>' +
          '<div class="input-group"><input type="tel" id="phoneInput" placeholder="手机号"></div>' +
          '<div class="input-group sms-row">' +
            '<input type="text" id="smsCodeInput" placeholder="短信验证码">' +
            '<button class="sms-send-btn" id="sendSmsBtn">获取验证码</button>' +
          '</div>' +
        '</div>' +
        '<div id="passwordForm" style="display:none;">' +
          '<div class="input-group"><input type="text" id="userInput" placeholder="手机号/邮箱/用户名"></div>' +
          '<div class="input-group">' +
            '<input type="password" id="passwordInput" placeholder="密码">' +
            '<span class="toggle-password" id="togglePassword" style="position:absolute;right:1rem;top:50%;transform:translateY(-50%);cursor:pointer;">' +
              '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>' +
            '</span>' +
          '</div>' +
        '</div>' +
        '<button class="submit-btn" id="loginSubmitBtn" disabled>登录</button>' +
        '<div class="other-login">' +
          '<p>其他登录方式</p>' +
          '<div class="social-icons">' +
            '<div class="social-icon" id="emailLogin" title="邮箱登录">📧</div>' +
            '<div class="social-icon" id="wechatLogin" title="微信登录">💬</div>' +
            '<div class="social-icon" id="qqLogin" title="QQ登录">🐧</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

    var div = document.createElement('div');
    div.innerHTML = modalHTML;
    document.body.appendChild(div.firstElementChild);
  }

  // ========== 更新用户 UI ==========
  window.updateUserUI = function() {
    var userArea = document.getElementById('userArea');
    if (!userArea) return;
    var currentUser = getCurrentUser();
    if (currentUser) {
      var avatar = localStorage.getItem(AVATAR_KEY);
      var avatarStyle = avatar
        ? 'background-image: url(' + avatar + '); background-size: cover; background-position: center; color: transparent;'
        : '';
      var initial = avatar ? '' : currentUser[0].toUpperCase();
      userArea.innerHTML =
        '<span style="color:var(--text-secondary);font-size:0.85rem;">' + currentUser + '</span>' +
        '<div class="user-avatar" id="profileAvatar" style="cursor:pointer;' + avatarStyle + '">' + initial + '</div>' +
        '<button class="login-btn" id="logoutBtn" style="font-size:0.8rem;">退出</button>';
      document.getElementById('logoutBtn').addEventListener('click', function() {
        clearCurrentUser();
        updateUserUI();
      });
      document.getElementById('profileAvatar').addEventListener('click', function() {
        window.location.href = 'profile.html';
      });
    } else {
      userArea.innerHTML = '<button class="login-btn" id="loginBtn">登录</button>';
      document.getElementById('loginBtn').addEventListener('click', window.openLoginModal);
    }
  };

  // ========== 登录弹窗控制 ==========
  window.openLoginModal = function() {
    injectLoginModal();
    var modal = document.getElementById('loginModal');
    modal.classList.add('active');
    resetLoginModal();
    bindLoginEvents();
  };

  window.closeLoginModal = function() {
    var modal = document.getElementById('loginModal');
    if (modal) modal.classList.remove('active');
  };

  function resetLoginModal() {
    var phoneInput = document.getElementById('phoneInput');
    var smsCodeInput = document.getElementById('smsCodeInput');
    var userInput = document.getElementById('userInput');
    var passwordInput = document.getElementById('passwordInput');
    var submitBtn = document.getElementById('loginSubmitBtn');
    if (phoneInput) phoneInput.value = '';
    if (smsCodeInput) smsCodeInput.value = '';
    if (userInput) userInput.value = '';
    if (passwordInput) passwordInput.value = '';
    if (submitBtn) submitBtn.disabled = true;
    document.querySelectorAll('.login-tab').forEach(function(t) { t.classList.remove('active'); });
    var smsTab = document.querySelector('.login-tab[data-tab="sms"]');
    if (smsTab) smsTab.classList.add('active');
    var smsForm = document.getElementById('smsForm');
    var passwordForm = document.getElementById('passwordForm');
    if (smsForm) smsForm.style.display = 'block';
    if (passwordForm) passwordForm.style.display = 'none';
  }

  var loginEventsBound = false;
  function bindLoginEvents() {
    if (loginEventsBound) return;
    loginEventsBound = true;

    // 关闭按钮
    var closeBtn = document.getElementById('closeLoginModal');
    if (closeBtn) closeBtn.addEventListener('click', window.closeLoginModal);

    // 点击遮罩关闭
    var modal = document.getElementById('loginModal');
    if (modal) {
      modal.addEventListener('click', function(e) {
        if (e.target === modal) window.closeLoginModal();
      });
    }

    // 标签切换
    document.querySelectorAll('.login-tab').forEach(function(tab) {
      tab.addEventListener('click', function() {
        document.querySelectorAll('.login-tab').forEach(function(t) { t.classList.remove('active'); });
        tab.classList.add('active');
        if (tab.dataset.tab === 'sms') {
          document.getElementById('smsForm').style.display = 'block';
          document.getElementById('passwordForm').style.display = 'none';
        } else {
          document.getElementById('smsForm').style.display = 'none';
          document.getElementById('passwordForm').style.display = 'block';
        }
      });
    });

    // 验证码发送
    var smsCountdown = 0;
    var sendSmsBtn = document.getElementById('sendSmsBtn');
    if (sendSmsBtn) {
      sendSmsBtn.addEventListener('click', function() {
        var phone = document.getElementById('phoneInput').value;
        if (!/^1\d{10}$/.test(phone)) {
          window.showToast('请输入正确的手机号', 'error');
          return;
        }
        smsCountdown = 60;
        this.disabled = true;
        this.textContent = '60s';
        var self = this;
        var timer = setInterval(function() {
          smsCountdown--;
          if (smsCountdown <= 0) {
            clearInterval(timer);
            self.disabled = false;
            self.textContent = '获取验证码';
          } else {
            self.textContent = smsCountdown + 's';
          }
        }, 1000);
        window.showToast('验证码已发送（模拟环境）', 'info');
      });
    }

    // 密码显示切换
    var togglePwd = document.getElementById('togglePassword');
    if (togglePwd) {
      togglePwd.addEventListener('click', function() {
        var input = document.getElementById('passwordInput');
        input.type = input.type === 'password' ? 'text' : 'password';
      });
    }

    // 输入框监听 - 启用提交按钮
    var phoneInput = document.getElementById('phoneInput');
    var smsCodeInput = document.getElementById('smsCodeInput');
    var userInput = document.getElementById('userInput');
    var passwordInput = document.getElementById('passwordInput');
    var submitBtn = document.getElementById('loginSubmitBtn');

    function checkSubmit() {
      var isSms = document.getElementById('smsForm').style.display !== 'none';
      if (isSms) {
        submitBtn.disabled = !(phoneInput.value.trim() && smsCodeInput.value.trim());
      } else {
        submitBtn.disabled = !(userInput.value.trim() && passwordInput.value.trim());
      }
    }
    if (phoneInput) phoneInput.addEventListener('input', checkSubmit);
    if (smsCodeInput) smsCodeInput.addEventListener('input', checkSubmit);
    if (userInput) userInput.addEventListener('input', checkSubmit);
    if (passwordInput) passwordInput.addEventListener('input', checkSubmit);

    // 提交登录
    if (submitBtn) {
      submitBtn.addEventListener('click', function() {
        var isSms = document.getElementById('smsForm').style.display !== 'none';
        var username;
        if (isSms) {
          username = '用户' + phoneInput.value.slice(-4);
        } else {
          username = userInput.value.trim();
        }
        setCurrentUser(username);
        window.closeLoginModal();
        updateUserUI();
        window.showToast('登录成功，欢迎回来！', 'success');
      });
    }

    // 第三方登录
    ['emailLogin', 'wechatLogin', 'qqLogin'].forEach(function(id) {
      var btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener('click', function() {
          var names = { emailLogin: '邮箱用户', wechatLogin: '微信用户', qqLogin: 'QQ用户' };
          setCurrentUser(names[id]);
          window.closeLoginModal();
          updateUserUI();
          window.showToast('登录成功，欢迎回来！', 'success');
        });
      }
    });
  }

  // ========== 检查登录状态 ==========
  window.requireLogin = function(callback) {
    if (getCurrentUser()) {
      if (callback) callback();
      return true;
    } else {
      window.showToast('请先登录后再使用此功能', 'warning');
      window.openLoginModal();
      return false;
    }
  };

  // ========== 初始化 ==========
  document.addEventListener('DOMContentLoaded', function() {
    injectLoginModal();
    injectBadgeCSS();
    updateUserUI();
    updateNotificationBadges();
    window.addEventListener('storage', function(e) {
      if (e.key === CURRENT_USER_KEY) { updateUserUI(); }
    });
  });

  // ========== 角标样式注入 ==========
  function injectBadgeCSS() {
    if (document.getElementById('badge-css')) return;
    var style = document.createElement('style');
    style.id = 'badge-css';
    style.textContent = '.nav-badge{display:none;position:absolute;top:-4px;right:-10px;min-width:16px;height:16px;background:#ef4444;color:#fff;border-radius:8px;font-size:0.65rem;font-weight:700;text-align:center;line-height:16px;padding:0 4px;}.nav-badge-dot{display:none;position:absolute;top:2px;right:-6px;width:8px;height:8px;background:#ef4444;border-radius:50%;}.nav-link-wrap{position:relative;display:inline-block;}';
    document.head.appendChild(style);
  }

  // ========== 新消息通知角标 ==========
  window.updateNotificationBadges = function() {
    var now = Date.now();
    var lastDiscussion = parseInt(localStorage.getItem('cs_last_viewed_discussion') || '0');
    var lastChat = parseInt(localStorage.getItem('cs_last_viewed_chat') || '0');

    // 讨论区：检查是否有新帖子或回复
    var hasNewDiscussion = false;
    try {
      var threads = JSON.parse(localStorage.getItem('cs_discussion_threads') || '[]');
      for (var i = 0; i < threads.length; i++) {
        var t = threads[i];
        if (t.time && new Date(t.time).getTime() > lastDiscussion) { hasNewDiscussion = true; break; }
        if (t.replies && t.replies.length) {
          for (var j = 0; j < t.replies.length; j++) {
            if (t.replies[j].time && new Date(t.replies[j].time).getTime() > lastDiscussion) { hasNewDiscussion = true; break; }
          }
          if (hasNewDiscussion) break;
        }
      }
    } catch(e) {}

    // 聊天室：检查是否有新消息（跨所有频道）
    var hasNewChat = false;
    try {
      for (var k = 0; k < localStorage.length; k++) {
        var key = localStorage.key(k);
        if (key && key.startsWith('cs_chat_messages_')) {
          var msgs = JSON.parse(localStorage.getItem(key) || '[]');
          if (msgs.length && msgs[msgs.length - 1].time && new Date(msgs[msgs.length - 1].time).getTime() > lastChat) {
            hasNewChat = true; break;
          }
        }
      }
    } catch(e) {}

    // 更新导航栏角标
    var discBadge = document.getElementById('discBadge');
    var chatBadge = document.getElementById('chatBadge');
    if (discBadge) discBadge.style.display = hasNewDiscussion ? 'inline-block' : 'none';
    if (chatBadge) chatBadge.style.display = hasNewChat ? 'inline-block' : 'none';
  };

  // 记录最后查看时间
  window.markViewed = function(page) {
    localStorage.setItem('cs_last_viewed_' + page, Date.now());
    updateNotificationBadges();
  };

})();