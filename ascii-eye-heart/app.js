(() => {
  'use strict';

  const SESSION_KEY = 'irisvault_session_uid';

  function safeStorageGet(k) {
    try { return localStorage.getItem(k); } catch (_) { return null; }
  }
  function safeStorageSet(k, v) {
    try { localStorage.setItem(k, v); } catch (_) {}
  }
  function safeStorageRemove(k) {
    try { localStorage.removeItem(k); } catch (_) {}
  }

  const eyeCanvas = document.getElementById('eye-canvas');
  const eyeRenderer = new window.RealisticEyeRenderer(eyeCanvas);
  const introSequence = new window.IntroSequence(
    document.getElementById('intro-overlay'),
    document.getElementById('intro-eye-canvas'),
    document.getElementById('intro-lid-top'),
    document.getElementById('intro-lid-bottom')
  );
  const authBg = new window.AuthInteractiveBg(document.getElementById('auth-bg-canvas'));
  const music = new window.AutoMusicPlayer();
  const db = new window.ShowcaseDB();

  // Intro & Auth DOM
  const introSkip = document.getElementById('intro-skip');
  const authOverlay = document.getElementById('auth-overlay');
  const authBtnBgm = document.getElementById('auth-btn-bgm');
  const authBgmBars = document.getElementById('auth-bgm-bars');
  const authBgmLabel = document.getElementById('auth-bgm-label');
  const authTabs = Array.from(document.querySelectorAll('.auth-tab'));
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const loginIdentity = document.getElementById('login-identity');
  const loginPassword = document.getElementById('login-password');
  const loginError = document.getElementById('login-error');
  const authQuickUsers = document.getElementById('auth-quick-users');

  const regDisplay = document.getElementById('reg-display');
  const regUsername = document.getElementById('reg-username');
  const regEmail = document.getElementById('reg-email');
  const regSendCode = document.getElementById('reg-send-code');
  const regVerifyCode = document.getElementById('reg-verify-code');
  const regVerifyNotice = document.getElementById('reg-verify-notice');
  const regRole = document.getElementById('reg-role');
  const regBio = document.getElementById('reg-bio');
  const regPassword = document.getElementById('reg-password');
  const regConfirm = document.getElementById('reg-confirm');
  const regSwatches = Array.from(document.querySelectorAll('#reg-swatches .swatch'));
  const registerError = document.getElementById('register-error');

  // Header & Nav DOM
  const brandEyeTrigger = document.getElementById('brand-eye-trigger');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navDlCount = document.getElementById('nav-dl-count');
  const navFavCount = document.getElementById('nav-fav-count');
  const searchInput = document.getElementById('search-input');
  const btnOpenAi = document.getElementById('btn-open-ai');
  const btnOpenFeedback = document.getElementById('btn-open-feedback');
  const btnInstallApp = document.getElementById('btn-install-app');
  const btnBgm = document.getElementById('btn-bgm');
  const bgmBars = document.getElementById('bgm-bars');
  const bgmLabel = document.getElementById('bgm-label');
  const bgmUpload = document.getElementById('bgm-upload');
  const btnOpenPublish = document.getElementById('btn-open-publish');

  const btnUserMenu = document.getElementById('btn-user-menu');
  const userDropdown = document.getElementById('user-dropdown');
  const headerAvatar = document.getElementById('header-avatar');
  const headerUsername = document.getElementById('header-username');
  const ddDisplayName = document.getElementById('dd-display-name');
  const ddEmail = document.getElementById('dd-email');
  const ddUserList = document.getElementById('dd-user-list');

  // Views
  const views = {
    store: document.getElementById('view-store'),
    downloads: document.getElementById('view-downloads'),
    favorites: document.getElementById('view-favorites'),
    account: document.getElementById('view-account'),
  };

  // Storefront DOM
  const statProjects = document.getElementById('stat-projects');
  const statVideos = document.getElementById('stat-videos');
  const statFiles = document.getElementById('stat-files');
  const featuredCard = document.getElementById('featured-card');
  const featuredDots = document.getElementById('featured-dots');
  const featPrev = document.getElementById('feat-prev');
  const featNext = document.getElementById('feat-next');
  const categoryTabs = Array.from(document.querySelectorAll('#category-tabs .cat-tab'));
  const sortSelect = document.getElementById('sort-select');
  const projectGrid = document.getElementById('project-grid');

  // Downloads & Favorites DOM
  const dlFilterTabs = Array.from(document.querySelectorAll('#dl-filter-tabs .cat-tab'));
  const dlSummary = document.getElementById('dl-summary');
  const downloadsTbody = document.getElementById('downloads-tbody');
  const dlHistoryList = document.getElementById('dl-history-list');
  const btnDownloadEverything = document.getElementById('btn-download-everything');
  const btnClearDlHistory = document.getElementById('btn-clear-dl-history');
  const favOwnerName = document.getElementById('fav-owner-name');
  const favoritesGrid = document.getElementById('favorites-grid');
  const btnFavBrowse = document.getElementById('btn-fav-browse');

  // Account & Settings DOM
  const accountHeroCard = document.getElementById('account-hero-card');
  const accountTabs = Array.from(document.querySelectorAll('#account-tabs .cat-tab'));
  const accPanels = {
    'past-projects': document.getElementById('acc-panel-past-projects'),
    users: document.getElementById('acc-panel-users'),
    settings: document.getElementById('acc-panel-settings'),
  };
  const accountProjectsGrid = document.getElementById('account-projects-grid');
  const usersGrid = document.getElementById('users-grid');
  const btnAccNewProject = document.getElementById('btn-acc-new-project');
  const btnAccAddUser = document.getElementById('btn-acc-add-user');

  // Settings Forms
  const settingsProfileForm = document.getElementById('settings-profile-form');
  const setDisplayName = document.getElementById('set-display-name');
  const setUsername = document.getElementById('set-username');
  const setEmail = document.getElementById('set-email');
  const setRole = document.getElementById('set-role');
  const setBio = document.getElementById('set-bio');
  const setAvatarFile = document.getElementById('set-avatar-file');
  const setAvatarStatus = document.getElementById('set-avatar-status');
  const setSwatches = Array.from(document.querySelectorAll('#set-swatches .swatch'));
  const profileSaveMsg = document.getElementById('profile-save-msg');

  const settingsPrefsForm = document.getElementById('settings-prefs-form');
  const setSiteTheme = document.getElementById('set-site-theme');
  const setEyeTheme = document.getElementById('set-eye-theme');
  const setGazeEnabled = document.getElementById('set-gaze-enabled');
  const setPlayIntro = document.getElementById('set-play-intro');
  const setMusicAutoplay = document.getElementById('set-music-autoplay');
  const setMusicVolume = document.getElementById('set-music-volume');
  const setVolLabel = document.getElementById('set-vol-label');
  const btnSettingsAi = document.getElementById('btn-settings-ai');
  const btnReplayIntro = document.getElementById('btn-replay-intro');
  const prefsSaveMsg = document.getElementById('prefs-save-msg');

  const settingsSecurityForm = document.getElementById('settings-security-form');
  const secVerifyBox = document.getElementById('sec-verify-box');
  const secCurrentPw = document.getElementById('sec-current-pw');
  const secNewPw = document.getElementById('sec-new-pw');
  const secConfirmPw = document.getElementById('sec-confirm-pw');
  const secSaveMsg = document.getElementById('sec-save-msg');
  const btnSettingsInstall = document.getElementById('btn-settings-install');
  const btnExportBackup = document.getElementById('btn-export-backup');
  const btnDeleteAccount = document.getElementById('btn-delete-account');

  // Detail & Publish Modals
  const detailModal = document.getElementById('detail-modal');
  const detailClose = document.getElementById('detail-close');
  const detailContent = document.getElementById('detail-content');

  const publishModal = document.getElementById('publish-modal');
  const publishClose = document.getElementById('publish-close');
  const publishCancel = document.getElementById('publish-cancel');
  const publishHeading = document.getElementById('publish-heading');
  const publishForm = document.getElementById('publish-form');
  const formId = document.getElementById('form-project-id');
  const formTitle = document.getElementById('form-title');
  const formVersion = document.getElementById('form-version');
  const formCategory = document.getElementById('form-category');
  const formTags = document.getElementById('form-tags');
  const formCaption = document.getElementById('form-caption');
  const formBio = document.getElementById('form-bio');
  const formCover = document.getElementById('form-cover');
  const formVideo = document.getElementById('form-video');
  const formGallery = document.getElementById('form-gallery');
  const formFiles = document.getElementById('form-files');
  const formFeatured = document.getElementById('form-featured');
  const coverStatus = document.getElementById('cover-status');
  const videoStatus = document.getElementById('video-status');
  const galleryStatus = document.getElementById('gallery-status');
  const filesStatus = document.getElementById('files-status');

  // AI Appearance Modal DOM
  const aiModal = document.getElementById('ai-modal');
  const aiClose = document.getElementById('ai-close');
  const aiDone = document.getElementById('ai-done');
  const aiPromptForm = document.getElementById('ai-prompt-form');
  const aiPromptInput = document.getElementById('ai-prompt-input');
  const aiMediaInput = document.getElementById('ai-media-input');
  const aiMediaStatus = document.getElementById('ai-media-status');
  const aiResultBox = document.getElementById('ai-result-box');
  const aiResultMsg = document.getElementById('ai-result-msg');
  const aiExtractedSwatches = document.getElementById('ai-extracted-swatches');
  const aiResetTheme = document.getElementById('ai-reset-theme');

  // Feedback Modal DOM
  const feedbackModal = document.getElementById('feedback-modal');
  const fbClose = document.getElementById('fb-close');
  const fbCancel = document.getElementById('fb-cancel');
  const feedbackForm = document.getElementById('feedback-form');
  const fbCategory = document.getElementById('fb-category');
  const fbTitle = document.getElementById('fb-title');
  const fbMessage = document.getElementById('fb-message');
  const fbAiResult = document.getElementById('fb-ai-result');

  // Install Modal DOM
  const installModal = document.getElementById('install-modal');
  const installClose = document.getElementById('install-close');
  const installOk = document.getElementById('install-ok');
  const installEnvNote = document.getElementById('install-env-note');

  // Hidden Admin Gate & Portal DOM
  const adminGateModal = document.getElementById('admin-gate-modal');
  const adminGateClose = document.getElementById('admin-gate-close');
  const adminGateCancel = document.getElementById('admin-gate-cancel');
  const adminGateForm = document.getElementById('admin-gate-form');
  const adminPassInput = document.getElementById('admin-pass-input');
  const adminGateError = document.getElementById('admin-gate-error');

  const adminModal = document.getElementById('admin-modal');
  const adminClose = document.getElementById('admin-close');
  const adminTabs = Array.from(document.querySelectorAll('#admin-tabs .cat-tab'));
  const admPanels = {
    feedback: document.getElementById('adm-panel-feedback'),
    email: document.getElementById('adm-panel-email'),
    moderation: document.getElementById('adm-panel-moderation'),
  };
  const admFbCount = document.getElementById('adm-fb-count');
  const admFeedbackList = document.getElementById('adm-feedback-list');
  const admModerationList = document.getElementById('adm-moderation-list');
  const admSenderEmail = document.getElementById('adm-sender-email');
  const admDeliveryMode = document.getElementById('adm-delivery-mode');
  const admEjsService = document.getElementById('adm-ejs-service');
  const admEjsTemplate = document.getElementById('adm-ejs-template');
  const admEjsKey = document.getElementById('adm-ejs-key');
  const admWebhookUrl = document.getElementById('adm-webhook-url');
  const admNewPass = document.getElementById('adm-new-pass');
  const admConfigMsg = document.getElementById('adm-config-msg');

  // State
  let projects = [];
  let users = [];
  let feedbackList = [];
  let adminConfig = null;
  let currentUser = null;
  let currentView = 'store';
  let currentAccTab = 'past-projects';
  let dlFilter = 'all';
  let featuredIndex = 0;
  let activeCategory = 'All';
  let searchQuery = '';
  let sortMode = 'newest';
  let regSelectedColor = '#287a94';
  let setSelectedColor = '#287a94';
  let pendingVerification = null; // { email, code, expiresAt }
  let deferredInstallPrompt = null;
  const objectUrlCache = new Map();

  // ==================== EYE & PWA INSTALL ====================
  function animateEye(now) {
    if (currentView === 'store' && authOverlay.hidden) {
      eyeRenderer.render(now);
    }
    requestAnimationFrame(animateEye);
  }
  requestAnimationFrame(animateEye);

  if ('serviceWorker' in navigator && (location.protocol === 'http:' || location.protocol === 'https:')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
  });

  async function triggerInstallApp() {
    if (deferredInstallPrompt) {
      deferredInstallPrompt.prompt();
      try { await deferredInstallPrompt.userChoice; } catch (_) {}
      deferredInstallPrompt = null;
      return;
    }
    installEnvNote.textContent =
      location.protocol === 'file:'
        ? 'Note: One-click browser install prompts require serving over http://localhost or https://, or using your browser menu.'
        : 'Tip: In Chrome or Edge, you can also click the Install icon at the right edge of the address bar.';
    installModal.hidden = false;
  }

  btnInstallApp.addEventListener('click', triggerInstallApp);
  btnSettingsInstall.addEventListener('click', triggerInstallApp);
  installClose.addEventListener('click', () => (installModal.hidden = true));
  installOk.addEventListener('click', () => (installModal.hidden = true));

  // ==================== MUSIC SYNC ACROSS ALL PAGES ====================
  function updateMusicButtons(playing, muted) {
    const isOff = muted || !playing;
    const label = muted ? 'Muted' : 'Music On';
    bgmBars.classList.toggle('paused', isOff);
    bgmLabel.textContent = label;
    authBgmBars.classList.toggle('paused', isOff);
    authBgmLabel.textContent = label;
  }

  music.onStateChange = ({ playing, muted }) => updateMusicButtons(playing, muted);
  updateMusicButtons(music.isPlaying, music.muted);

  btnBgm.addEventListener('click', () => music.toggleMute());
  authBtnBgm.addEventListener('click', () => music.toggleMute());
  bgmUpload.addEventListener('change', (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) music.loadCustomTrack(file);
  });

  // ==================== THEME ENGINE ====================
  const THEME_EYE_BG = {
    'steam-slate': { hex: '#0e141b', rgb: [14, 20, 27] },
    'obsidian-emerald': { hex: '#070d0b', rgb: [7, 13, 11] },
    'midnight-crimson': { hex: '#0b0609', rgb: [11, 6, 9] },
    'amber-studio': { hex: '#0c0907', rgb: [12, 9, 7] },
    'nordic-daylight': { hex: '#142030', rgb: [20, 32, 48] },
  };

  function hexToRgbArray(hex) {
    const clean = String(hex || '').replace('#', '');
    if (clean.length !== 6) return [14, 20, 27];
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16),
    ];
  }

  function clearCustomThemeVars() {
    const root = document.documentElement;
    [
      '--steam-header',
      '--steam-bg',
      '--steam-bg-top',
      '--steam-bg-bottom',
      '--steam-deep',
      '--steam-card',
      '--steam-card-hover',
      '--steam-cyan',
      '--text-main',
      '--text-body',
    ].forEach((prop) => root.style.removeProperty(prop));
  }

  function applySiteTheme(themeKey, customTokens = null) {
    const root = document.documentElement;
    clearCustomThemeVars();

    if (customTokens) {
      root.setAttribute('data-site-theme', customTokens.isLight ? 'nordic-daylight' : 'custom-ai');
      root.style.setProperty('--steam-header', customTokens.header);
      root.style.setProperty('--steam-bg', customTokens.bg);
      root.style.setProperty('--steam-bg-top', customTokens.cardHover);
      root.style.setProperty('--steam-bg-bottom', customTokens.deep);
      root.style.setProperty('--steam-deep', customTokens.deep);
      root.style.setProperty('--steam-card', customTokens.card);
      root.style.setProperty('--steam-card-hover', customTokens.cardHover);
      root.style.setProperty('--steam-cyan', customTokens.accent);
      root.style.setProperty('--text-main', customTokens.textMain);
      root.style.setProperty('--text-body', customTokens.textBody);
      eyeRenderer.setBackgroundColor(customTokens.deep, hexToRgbArray(customTokens.deep));
    } else {
      const key = THEME_EYE_BG[themeKey] ? themeKey : 'steam-slate';
      root.setAttribute('data-site-theme', key);
      const bg = THEME_EYE_BG[key];
      eyeRenderer.setBackgroundColor(bg.hex, bg.rgb);
    }
  }

  function applyUserPreferences(user) {
    if (!user || !user.settings) return;
    const s = user.settings;
    applySiteTheme(s.siteTheme || 'steam-slate', s.customTheme || null);
    eyeRenderer.setTheme(s.eyeTheme || 'ocean-gold');
    eyeRenderer.setGazeEnabled(s.gazeEnabled !== false);
    if (typeof s.musicVolume === 'number') {
      music.setVolume(s.musicVolume);
    }
    if (s.musicAutoplay === false && !music.muted) {
      music.setMuted(true);
    }
  }

  // ==================== UTILITIES ====================
  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    let idx = 0;
    let val = bytes;
    while (val >= 1024 && idx < units.length - 1) {
      val /= 1024;
      idx++;
    }
    return `${val < 10 && idx > 0 ? val.toFixed(1) : Math.round(val)} ${units[idx]}`;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveBlobUrl(key, blobOrUrl) {
    if (!blobOrUrl) return '';
    if (typeof blobOrUrl === 'string') return blobOrUrl;
    if (objectUrlCache.has(key)) return objectUrlCache.get(key);
    const url = URL.createObjectURL(blobOrUrl);
    objectUrlCache.set(key, url);
    return url;
  }

  function getCoverUrl(proj) {
    if (proj.coverBlob) return resolveBlobUrl(`${proj.id}:cover`, proj.coverBlob);
    return proj.coverUrl || window.makeCoverSvg(proj.title, proj.category, '#18283b', '#0d141d', '#66c0f4');
  }

  function getVideoUrl(proj) {
    if (proj.videoBlob) return resolveBlobUrl(`${proj.id}:video`, proj.videoBlob);
    return proj.videoUrl || '';
  }

  function getGalleryUrls(proj) {
    const list = [];
    if (Array.isArray(proj.galleryBlobs)) {
      proj.galleryBlobs.forEach((b, idx) => list.push(resolveBlobUrl(`${proj.id}:gal:${idx}`, b)));
    }
    if (Array.isArray(proj.galleryUrls)) {
      proj.galleryUrls.forEach((u) => list.push(u));
    }
    return list;
  }

  function getUserAvatarHtml(user) {
    if (!user) return '?';
    if (user.avatarBlob) {
      const src = resolveBlobUrl(`user:${user.id}:avatar`, user.avatarBlob);
      return `<img src="${src}" alt="${escapeHtml(user.displayName)}" />`;
    }
    return escapeHtml((user.displayName || user.username || '?')[0].toUpperCase());
  }

  function getFileExt(name) {
    const parts = String(name || '').split('.');
    return parts.length > 1 ? parts.pop().slice(0, 8) : 'FILE';
  }

  function isFavorite(projectId) {
    return Boolean(currentUser && Array.isArray(currentUser.favorites) && currentUser.favorites.includes(projectId));
  }

  async function toggleFavorite(projectId) {
    if (!currentUser) return;
    const favs = new Set(currentUser.favorites || []);
    if (favs.has(projectId)) favs.delete(projectId);
    else favs.add(projectId);
    currentUser.favorites = Array.from(favs);
    await db.saveUser(currentUser);
    refreshAll();
  }

  async function downloadFileItem(fileObj, proj, idx) {
    let url = '';
    if (fileObj.blob) {
      url = resolveBlobUrl(`${proj.id}:file:${idx}:${fileObj.name}`, fileObj.blob);
    } else if (fileObj.dataUrl) {
      url = fileObj.dataUrl;
    }
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = fileObj.name || 'download';
    document.body.appendChild(a);
    a.click();
    a.remove();

    if (currentUser) {
      const history = Array.isArray(currentUser.downloadHistory) ? currentUser.downloadHistory : [];
      history.unshift({
        fileName: fileObj.name,
        projectId: proj.id,
        projectTitle: proj.title,
        size: fileObj.size || 0,
        at: new Date().toLocaleString(),
      });
      currentUser.downloadHistory = history.slice(0, 30);
      await db.saveUser(currentUser);
      if (currentView === 'downloads') renderDownloads();
      if (currentView === 'account') renderAccountHero();
    }
  }

  // ==================== EMAIL VERIFICATION DISPATCHER ====================
  async function dispatchVerificationCode(targetEmail) {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    pendingVerification = {
      email: targetEmail.toLowerCase(),
      code,
      expiresAt: Date.now() + 10 * 60 * 1000,
    };

    const cfg = adminConfig || (await db.getAdminConfig());
    const fromEmail = cfg.senderEmail || 'developer@irisvault.local';

    if (cfg.deliveryMode === 'emailjs' && cfg.emailjsServiceId && cfg.emailjsTemplateId && cfg.emailjsPublicKey) {
      try {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: cfg.emailjsServiceId,
            template_id: cfg.emailjsTemplateId,
            user_id: cfg.emailjsPublicKey,
            template_params: {
              to_email: targetEmail,
              from_email: fromEmail,
              verification_code: code,
            },
          }),
        });
        if (res.ok) {
          return {
            ok: true,
            text: `Verification code dispatched from ${fromEmail} to ${targetEmail}. Check your inbox.`,
          };
        }
      } catch (_) {}
    }

    if (cfg.deliveryMode === 'webhook' && cfg.webhookUrl) {
      try {
        const res = await fetch(cfg.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ to: targetEmail, from: fromEmail, code }),
        });
        if (res.ok) {
          return {
            ok: true,
            text: `Verification code sent via relay from ${fromEmail} to ${targetEmail}.`,
          };
        }
      } catch (_) {}
    }

    // Local preview fallback (works offline/static without an external mail relay)
    return {
      ok: true,
      text: `Verification email prepared from ${fromEmail} → ${targetEmail}. Preview Code: ${code} (configure EmailJS/Webhook in Admin for live inbox delivery).`,
    };
  }

  // ==================== AUTH & MULTI-USER ====================
  async function setActiveUser(user, openView = null, withIntro = false) {
    currentUser = user;
    safeStorageSet(SESSION_KEY, user.id);
    applyUserPreferences(user);
    hideAuthOverlay();
    if (openView) switchView(openView);
    refreshAll();

    if (withIntro && (!user.settings || user.settings.playIntro !== false)) {
      const theme = user.settings ? user.settings.eyeTheme : 'ocean-gold';
      introSkip.onclick = () => introSequence.finish();
      introSequence.play(theme, () => {});
    }
  }

  function showAuthOverlay(defaultTab = 'login') {
    authOverlay.hidden = false;
    authBg.start();
    switchAuthTab(defaultTab);
    renderAuthQuickUsers();
  }

  function hideAuthOverlay() {
    authOverlay.hidden = true;
    authBg.stop();
  }

  function switchAuthTab(tab) {
    authTabs.forEach((b) => b.classList.toggle('active', b.dataset.authTab === tab));
    loginForm.hidden = tab !== 'login';
    registerForm.hidden = tab !== 'register';
    loginError.hidden = true;
    registerError.hidden = true;
  }

  function renderAuthQuickUsers() {
    authQuickUsers.innerHTML = users
      .map(
        (u) => `
        <button type="button" class="quick-user-chip" data-uid="${escapeHtml(u.id)}">
          <span class="user-avatar-sm" style="background:${escapeHtml(u.avatarColor || '#287a94')}">${getUserAvatarHtml(u)}</span>
          <span><strong>${escapeHtml(u.displayName)}</strong> <small>@${escapeHtml(u.username)}</small></span>
        </button>
      `
      )
      .join('');

    authQuickUsers.querySelectorAll('.quick-user-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const u = users.find((x) => x.id === btn.dataset.uid);
        if (u) setActiveUser(u, null, true);
      });
    });
  }

  authTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
  });

  regSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      regSwatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      regSelectedColor = sw.dataset.color;
    });
  });

  regSendCode.addEventListener('click', async () => {
    registerError.hidden = true;
    const email = regEmail.value.trim();
    if (!email || !email.includes('@')) {
      registerError.textContent = 'Enter a valid email address first to receive your verification code.';
      registerError.hidden = false;
      return;
    }
    const result = await dispatchVerificationCode(email);
    regVerifyNotice.textContent = result.text;
    regVerifyNotice.hidden = false;
  });

  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.hidden = true;
    const ident = loginIdentity.value.trim().toLowerCase();
    const pw = loginPassword.value;
    const pwHash = await window.hashPassword(pw);
    const match = users.find(
      (u) =>
        (u.username.toLowerCase() === ident || u.email.toLowerCase() === ident) &&
        u.passwordHash === pwHash
    );
    if (!match) {
      loginError.textContent = 'Invalid username/email or password. (Demo password: demo1234, or click a quick account below.)';
      loginError.hidden = false;
      return;
    }
    loginForm.reset();
    await setActiveUser(match, null, true);
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    registerError.hidden = true;
    const displayName = regDisplay.value.trim();
    const username = regUsername.value.trim().toLowerCase();
    const email = regEmail.value.trim().toLowerCase();
    const enteredCode = regVerifyCode.value.trim();
    const role = regRole.value.trim() || 'Creator & Developer';
    const bio = regBio.value.trim() || 'Building and sharing releases on IrisVault.';
    const pw = regPassword.value;
    const confirm = regConfirm.value;

    if (!pendingVerification || pendingVerification.email !== email) {
      registerError.textContent = 'Click "Send Code" first to receive a 6-digit verification code for your email.';
      registerError.hidden = false;
      return;
    }
    if (Date.now() > pendingVerification.expiresAt) {
      registerError.textContent = 'Verification code expired. Click "Send Code" to request a new one.';
      registerError.hidden = false;
      return;
    }
    if (enteredCode !== pendingVerification.code) {
      registerError.textContent = 'Incorrect 6-digit verification code.';
      registerError.hidden = false;
      return;
    }
    if (pw !== confirm) {
      registerError.textContent = 'Passwords do not match.';
      registerError.hidden = false;
      return;
    }
    if (users.some((u) => u.username.toLowerCase() === username || u.email.toLowerCase() === email)) {
      registerError.textContent = 'A user with that username or email already exists.';
      registerError.hidden = false;
      return;
    }

    const passwordHash = await window.hashPassword(pw);
    const newUser = {
      id: `user-${Date.now()}`,
      username,
      displayName,
      email,
      role,
      bio,
      avatarColor: regSelectedColor,
      avatarBlob: null,
      passwordHash,
      verified: true,
      favorites: [],
      downloadHistory: [],
      settings: {
        siteTheme: 'steam-slate',
        customTheme: null,
        eyeTheme: 'ocean-gold',
        gazeEnabled: true,
        playIntro: true,
        musicAutoplay: true,
        musicVolume: 0.48,
      },
      createdAt: new Date().toISOString().slice(0, 10),
    };

    pendingVerification = null;
    await db.saveUser(newUser);
    users.push(newUser);
    registerForm.reset();
    regVerifyNotice.hidden = true;
    await setActiveUser(newUser, 'account', true);
  });

  // Header User Dropdown
  btnUserMenu.addEventListener('click', (e) => {
    e.stopPropagation();
    const nextOpen = userDropdown.hidden;
    userDropdown.hidden = !nextOpen;
    btnUserMenu.setAttribute('aria-expanded', String(nextOpen));
  });
  window.addEventListener('click', () => {
    userDropdown.hidden = true;
    btnUserMenu.setAttribute('aria-expanded', 'false');
  });

  userDropdown.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dd-action]');
    if (!btn) return;
    const action = btn.dataset.ddAction;
    userDropdown.hidden = true;

    if (action === 'account') {
      switchView('account');
      switchAccountTab('past-projects');
    } else if (action === 'settings') {
      switchView('account');
      switchAccountTab('settings');
    } else if (action === 'favorites') {
      switchView('favorites');
    } else if (action === 'downloads') {
      switchView('downloads');
    } else if (action === 'add-user') {
      showAuthOverlay('register');
    } else if (action === 'logout') {
      safeStorageRemove(SESSION_KEY);
      showAuthOverlay('login');
    }
  });

  function renderHeaderUser() {
    if (!currentUser) return;
    headerAvatar.style.background = currentUser.avatarColor || '#287a94';
    headerAvatar.innerHTML = getUserAvatarHtml(currentUser);
    headerUsername.textContent = `@${currentUser.username}`;
    ddDisplayName.textContent = currentUser.displayName;
    ddEmail.textContent = currentUser.email;

    ddUserList.innerHTML = users
      .map(
        (u) => `
        <button type="button" class="dd-item ${u.id === currentUser.id ? 'active-dd' : ''}" data-switch-uid="${escapeHtml(u.id)}">
          <span>${escapeHtml(u.displayName)} (@${escapeHtml(u.username)})</span>
          <span>${u.id === currentUser.id ? '●' : ''}</span>
        </button>
      `
      )
      .join('');

    ddUserList.querySelectorAll('[data-switch-uid]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const u = users.find((x) => x.id === el.dataset.switchUid);
        if (u) {
          userDropdown.hidden = true;
          setActiveUser(u, null, false);
        }
      });
    });
  }

  // ==================== VIEW SWITCHING ====================
  function switchView(viewName) {
    currentView = viewName;
    navLinks.forEach((b) => b.classList.toggle('active', b.dataset.view === viewName));
    Object.keys(views).forEach((k) => {
      views[k].hidden = k !== viewName;
    });
    if (viewName === 'store') eyeRenderer.resize();
    if (viewName === 'downloads') renderDownloads();
    if (viewName === 'favorites') renderFavorites();
    if (viewName === 'account') renderAccountPage();
  }

  navLinks.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });
  btnFavBrowse.addEventListener('click', () => switchView('store'));

  // ==================== STOREFRONT ====================
  function updateCounts() {
    const totalFiles = projects.reduce((sum, p) => sum + (p.files ? p.files.length : 0), 0);
    statProjects.textContent = projects.length;
    statVideos.textContent = projects.filter((p) => Boolean(getVideoUrl(p))).length;
    statFiles.textContent = totalFiles;
    navDlCount.textContent = totalFiles;
    navFavCount.textContent = currentUser && currentUser.favorites ? currentUser.favorites.length : 0;
  }

  function renderTagsHtml(tags) {
    return (tags || [])
      .slice(0, 5)
      .map((tag, i) => `<span class="tag-chip tag-tone-${i % 5}">${escapeHtml(tag)}</span>`)
      .join('');
  }

  function renderProjectCardsHtml(list) {
    return list
      .map((proj) => {
        const cover = getCoverUrl(proj);
        const hasVideo = Boolean(getVideoUrl(proj));
        const fileCount = proj.files ? proj.files.length : 0;
        const fav = isFavorite(proj.id);

        return `
          <article class="project-card" data-id="${escapeHtml(proj.id)}">
            <div class="card-media">
              <button type="button" class="card-fav-btn ${fav ? 'favorited' : ''}" data-fav-id="${escapeHtml(proj.id)}" title="${fav ? 'Remove from Favorites' : 'Save to Favorites'}">
                ${fav ? '♥' : '♡'}
              </button>
              <img src="${cover}" alt="${escapeHtml(proj.title)}" loading="lazy" />
              <div class="card-badges">
                ${hasVideo ? '<span class="mini-badge video">VIDEO</span>' : ''}
                ${fileCount > 0 ? `<span class="mini-badge files">${fileCount} FILE${fileCount > 1 ? 'S' : ''}</span>` : ''}
              </div>
            </div>
            <div class="card-body">
              <div class="card-title-row">
                <h3>${escapeHtml(proj.title)}</h3>
                <span class="version-badge">${escapeHtml(proj.version || 'v1.0')}</span>
              </div>
              <p class="card-caption">${escapeHtml(proj.caption)}</p>
              <div class="tag-row">${renderTagsHtml((proj.tags || []).slice(0, 3))}</div>
              <div class="card-footer">
                <span>by ${escapeHtml(proj.ownerName || 'Creator')}</span>
                <span>${escapeHtml(proj.updatedAt || 'Today')}</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function bindCardEvents(container) {
    container.querySelectorAll('.card-fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFavorite(btn.dataset.favId);
      });
    });
    container.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('click', () => openDetailModal(card.dataset.id));
    });
  }

  function renderFeatured() {
    const featList = projects.filter((p) => p.featured);
    const pool = featList.length ? featList : projects;
    if (!pool.length) {
      featuredCard.innerHTML = '<div class="empty-state">No featured projects yet. Click "+ Upload Project" to publish one.</div>';
      featuredDots.innerHTML = '';
      return;
    }

    featuredIndex = ((featuredIndex % pool.length) + pool.length) % pool.length;
    const proj = pool[featuredIndex];
    const cover = getCoverUrl(proj);
    const video = getVideoUrl(proj);
    const gallery = getGalleryUrls(proj);
    const fav = isFavorite(proj.id);

    const mediaItems = [];
    if (video) mediaItems.push({ type: 'video', url: video, label: 'VIDEO PREVIEW' });
    mediaItems.push({ type: 'image', url: cover, label: 'COVER ART' });
    gallery.forEach((g) => mediaItems.push({ type: 'image', url: g, label: 'SCREENSHOT' }));

    const tiles = mediaItems.slice(0, 4);
    const firstMedia = tiles[0];
    const filesCount = proj.files ? proj.files.length : 0;
    const totalSize = (proj.files || []).reduce((s, f) => s + (f.size || 0), 0);

    featuredCard.innerHTML = `
      <div class="featured-stage" id="featured-stage">
        ${
          firstMedia.type === 'video'
            ? `<video src="${firstMedia.url}" controls muted autoplay loop playsinline></video>`
            : `<img src="${firstMedia.url}" alt="${escapeHtml(proj.title)}" />`
        }
        <span class="stage-badge">${firstMedia.label}</span>
      </div>
      <div class="featured-info">
        <div class="featured-title-row">
          <h3>${escapeHtml(proj.title)}</h3>
          <span class="version-badge">${escapeHtml(proj.version || 'v1.0')}</span>
        </div>

        <div class="featured-thumbs" id="featured-thumbs">
          ${tiles
            .map(
              (item, idx) => `
              <div class="thumb-tile ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
                ${
                  item.type === 'video'
                    ? `<video src="${item.url}" muted preload="metadata"></video><span class="thumb-play-dot">▶</span>`
                    : `<img src="${item.url}" alt="Thumbnail ${idx + 1}" />`
                }
              </div>
            `
            )
            .join('')}
        </div>

        <p class="featured-caption">${escapeHtml(proj.caption)}</p>
        <div class="tag-row">${renderTagsHtml(proj.tags)}</div>

        <div class="featured-footer">
          <span class="meta-pill">${filesCount} file${filesCount === 1 ? '' : 's'}${totalSize ? ` · ${formatBytes(totalSize)}` : ''}</span>
          <div class="featured-cta-group">
            <button type="button" class="btn-fav-inline ${fav ? 'favorited' : ''}" id="btn-featured-fav">${fav ? '♥ Saved' : '♡ Save'}</button>
            <button type="button" class="btn-steam-green" id="btn-featured-open">View Project</button>
          </div>
        </div>
      </div>
    `;

    const stageEl = document.getElementById('featured-stage');
    const thumbEls = Array.from(document.querySelectorAll('#featured-thumbs .thumb-tile'));
    thumbEls.forEach((tile) => {
      tile.addEventListener('click', () => {
        const item = tiles[Number(tile.dataset.idx)];
        thumbEls.forEach((t) => t.classList.remove('active'));
        tile.classList.add('active');
        stageEl.innerHTML =
          item.type === 'video'
            ? `<video src="${item.url}" controls muted autoplay loop playsinline></video><span class="stage-badge">${item.label}</span>`
            : `<img src="${item.url}" alt="${escapeHtml(proj.title)}" /><span class="stage-badge">${item.label}</span>`;
      });
    });

    document.getElementById('btn-featured-fav').addEventListener('click', () => toggleFavorite(proj.id));
    document.getElementById('btn-featured-open').addEventListener('click', () => openDetailModal(proj.id));

    featuredDots.innerHTML = pool
      .map(
        (_, idx) =>
          `<button type="button" class="carousel-dot ${idx === featuredIndex ? 'active' : ''}" data-dot="${idx}" aria-label="Featured slide ${idx + 1}"></button>`
      )
      .join('');

    featuredDots.querySelectorAll('.carousel-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        featuredIndex = Number(dot.dataset.dot);
        renderFeatured();
      });
    });
  }

  function getFilteredProjects() {
    let list = [...projects];
    if (activeCategory !== 'All') list = list.filter((p) => p.category === activeCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter((p) =>
        [p.title, p.caption, p.bio, p.category, p.ownerName, ...(p.tags || []), ...((p.files || []).map((f) => f.name))]
          .join(' ')
          .toLowerCase()
          .includes(q)
      );
    }
    if (sortMode === 'title') list.sort((a, b) => a.title.localeCompare(b.title));
    else if (sortMode === 'files') list.sort((a, b) => (b.files ? b.files.length : 0) - (a.files ? a.files.length : 0));
    else list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    return list;
  }

  function renderGrid() {
    const list = getFilteredProjects();
    if (!list.length) {
      projectGrid.innerHTML = '<div class="empty-state">No projects match this filter yet.</div>';
      return;
    }
    projectGrid.innerHTML = renderProjectCardsHtml(list);
    bindCardEvents(projectGrid);
  }

  // ==================== DOWNLOADS HUB ====================
  function getDownloadEntries() {
    const entries = [];
    projects.forEach((p) => {
      if (dlFilter === 'mine' && currentUser && p.ownerId !== currentUser.id) return;
      if (dlFilter === 'favorites' && !isFavorite(p.id)) return;
      (p.files || []).forEach((file, idx) => {
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          if (!`${file.name} ${p.title} ${p.category}`.toLowerCase().includes(q)) return;
        }
        entries.push({ file, proj: p, idx });
      });
    });
    return entries;
  }

  function renderDownloads() {
    const entries = getDownloadEntries();
    dlSummary.textContent = `${entries.length} file${entries.length === 1 ? '' : 's'} available`;

    if (!entries.length) {
      downloadsTbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:#8f98a0;padding:28px;">No downloadable files match this filter.</td></tr>`;
    } else {
      downloadsTbody.innerHTML = entries
        .map(
          (e, rowIdx) => `
          <tr>
            <td><span class="file-ext">${escapeHtml(getFileExt(e.file.name))}</span> <strong>${escapeHtml(e.file.name)}</strong></td>
            <td><button type="button" class="nav-link" style="padding:2px 6px;" data-open-proj="${escapeHtml(e.proj.id)}">${escapeHtml(e.proj.title)}</button></td>
            <td><span class="version-badge">${escapeHtml(e.proj.version || 'v1.0')}</span></td>
            <td>${escapeHtml(e.proj.category)}</td>
            <td>${formatBytes(e.file.size)}</td>
            <td><button type="button" class="btn-steam-green" style="padding:5px 12px;font-size:12px;" data-dl-row="${rowIdx}">Download</button></td>
          </tr>
        `
        )
        .join('');

      downloadsTbody.querySelectorAll('[data-dl-row]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const entry = entries[Number(btn.dataset.dlRow)];
          downloadFileItem(entry.file, entry.proj, entry.idx);
        });
      });
      downloadsTbody.querySelectorAll('[data-open-proj]').forEach((btn) => {
        btn.addEventListener('click', () => openDetailModal(btn.dataset.openProj));
      });
    }

    const history = (currentUser && currentUser.downloadHistory) || [];
    dlHistoryList.innerHTML = history.length
      ? history
          .map(
            (h) => `
          <div class="file-row">
            <div class="file-info">
              <span class="file-ext">${escapeHtml(getFileExt(h.fileName))}</span>
              <div>
                <div class="file-name">${escapeHtml(h.fileName)} <small style="color:#8f98a0;">from ${escapeHtml(h.projectTitle)}</small></div>
                <div class="file-size">${formatBytes(h.size)} · Downloaded ${escapeHtml(h.at)}</div>
              </div>
            </div>
          </div>
        `
          )
          .join('')
      : '<p class="meta-pill">No downloads recorded in this account yet.</p>';
  }

  dlFilterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dlFilterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      dlFilter = tab.dataset.dlFilter;
      renderDownloads();
    });
  });

  btnDownloadEverything.addEventListener('click', () => {
    const entries = getDownloadEntries();
    entries.forEach((e) => downloadFileItem(e.file, e.proj, e.idx));
  });

  btnClearDlHistory.addEventListener('click', async () => {
    if (!currentUser) return;
    currentUser.downloadHistory = [];
    await db.saveUser(currentUser);
    renderDownloads();
  });

  // ==================== FAVORITES ====================
  function renderFavorites() {
    favOwnerName.textContent = currentUser ? currentUser.displayName : 'you';
    const favList = projects.filter((p) => isFavorite(p.id));
    if (!favList.length) {
      favoritesGrid.innerHTML = '<div class="empty-state">No favorite projects saved yet. Click the ♡ heart icon on any project card to save it here.</div>';
      return;
    }
    favoritesGrid.innerHTML = renderProjectCardsHtml(favList);
    bindCardEvents(favoritesGrid);
  }

  // ==================== ACCOUNT & SETTINGS ====================
  function switchAccountTab(tabKey) {
    currentAccTab = tabKey;
    accountTabs.forEach((t) => t.classList.toggle('active', t.dataset.accTab === tabKey));
    Object.keys(accPanels).forEach((k) => {
      accPanels[k].hidden = k !== tabKey;
    });
    if (tabKey === 'settings') populateSettingsForms();
  }

  accountTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchAccountTab(tab.dataset.accTab));
  });

  function renderAccountHero() {
    if (!currentUser) return;
    const myProjects = projects.filter((p) => p.ownerId === currentUser.id);
    const myFiles = myProjects.reduce((s, p) => s + (p.files ? p.files.length : 0), 0);
    const myFavs = (currentUser.favorites || []).length;
    const myDls = (currentUser.downloadHistory || []).length;
    const badge = currentUser.verified
      ? '<span class="verified-pill" style="font-size:12px;">✓ Verified Email</span>'
      : '<span class="unverified-pill" style="font-size:12px;">Unverified Email</span>';

    accountHeroCard.innerHTML = `
      <div class="account-identity">
        <div class="account-avatar-lg" style="background:${escapeHtml(currentUser.avatarColor || '#287a94')}">
          ${getUserAvatarHtml(currentUser)}
        </div>
        <div>
          <h2>${escapeHtml(currentUser.displayName)} <span class="version-badge">@${escapeHtml(currentUser.username)}</span> ${badge}</h2>
          <div class="account-role">${escapeHtml(currentUser.role || 'Creator')} · Joined ${escapeHtml(currentUser.createdAt || '2026')}</div>
          <p class="account-bio">${escapeHtml(currentUser.bio || '')}</p>
        </div>
      </div>
      <div class="account-stats-row">
        <div class="stat-pill"><strong>${myProjects.length}</strong><span>Past Projects</span></div>
        <div class="stat-pill"><strong>${myFavs}</strong><span>Favorites</span></div>
        <div class="stat-pill"><strong>${myFiles}</strong><span>Uploaded Files</span></div>
        <div class="stat-pill"><strong>${myDls}</strong><span>Downloads</span></div>
      </div>
    `;
  }

  function renderAccountPastProjects() {
    if (!currentUser) return;
    const myProjects = projects.filter((p) => p.ownerId === currentUser.id);
    if (!myProjects.length) {
      accountProjectsGrid.innerHTML = '<div class="empty-state">You have not published any projects under this account yet. Click "+ Publish New Project" to add one!</div>';
      return;
    }
    accountProjectsGrid.innerHTML = renderProjectCardsHtml(myProjects);
    bindCardEvents(accountProjectsGrid);
  }

  function renderUsersGrid() {
    usersGrid.innerHTML = users
      .map((u) => {
        const isCurrent = currentUser && u.id === currentUser.id;
        const projCount = projects.filter((p) => p.ownerId === u.id).length;
        return `
          <div class="user-card ${isCurrent ? 'active-user' : ''}">
            <div class="user-card-head">
              <div class="user-avatar-sm" style="width:42px;height:42px;font-size:17px;background:${escapeHtml(u.avatarColor || '#287a94')}">${getUserAvatarHtml(u)}</div>
              <div>
                <strong style="color:var(--text-main);">${escapeHtml(u.displayName)}</strong>
                <div style="font-size:12px;color:var(--steam-cyan);">@${escapeHtml(u.username)} ${isCurrent ? '· Active' : ''}</div>
              </div>
            </div>
            <p class="card-caption">${escapeHtml(u.role || 'Creator')} — ${escapeHtml(u.bio || '')}</p>
            <div class="meta-pill">${projCount} published project${projCount === 1 ? '' : 's'} · ${(u.favorites || []).length} favorites</div>
            <div class="user-card-actions">
              ${
                isCurrent
                  ? '<button type="button" class="btn-secondary" disabled style="opacity:0.65;flex:1;">Current Account</button>'
                  : `<button type="button" class="btn-steam-green" style="flex:1;" data-use-uid="${escapeHtml(u.id)}">Switch to User</button>`
              }
              ${
                users.length > 1 && !isCurrent
                  ? `<button type="button" class="btn-danger" data-del-uid="${escapeHtml(u.id)}">Remove</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    usersGrid.querySelectorAll('[data-use-uid]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = users.find((x) => x.id === btn.dataset.useUid);
        if (target) setActiveUser(target, 'account', false);
      });
    });

    usersGrid.querySelectorAll('[data-del-uid]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        await db.deleteUser(btn.dataset.delUid);
        users = users.filter((u) => u.id !== btn.dataset.delUid);
        renderUsersGrid();
        renderHeaderUser();
      });
    });
  }

  function renderSecurityVerifyBox() {
    if (!currentUser) return;
    if (currentUser.verified) {
      secVerifyBox.innerHTML = `
        <span>Email Ownership: <strong class="verified-pill">✓ Verified (${escapeHtml(currentUser.email)})</strong></span>
        <button type="button" class="btn-secondary btn-compact" id="sec-resend-verify">Re-Verify</button>
      `;
    } else {
      secVerifyBox.innerHTML = `
        <span>Email Ownership: <strong class="unverified-pill">Unverified (${escapeHtml(currentUser.email)})</strong></span>
        <button type="button" class="btn-steam-green btn-compact" id="sec-resend-verify">Send Code</button>
      `;
    }

    document.getElementById('sec-resend-verify').addEventListener('click', async () => {
      const res = await dispatchVerificationCode(currentUser.email);
      secVerifyBox.innerHTML = `
        <div style="width:100%;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;">${escapeHtml(res.text)}</div>
          <div class="inline-action-input">
            <input type="text" id="sec-inline-code" maxlength="6" placeholder="Enter 6-digit code" style="background:var(--input-bg);border:1px solid var(--steam-border);color:var(--text-main);padding:6px 9px;border-radius:4px;" />
            <button type="button" class="btn-steam-green btn-compact" id="sec-confirm-code-btn">Confirm</button>
          </div>
        </div>
      `;
      document.getElementById('sec-confirm-code-btn').addEventListener('click', async () => {
        const entered = document.getElementById('sec-inline-code').value.trim();
        if (pendingVerification && entered === pendingVerification.code) {
          currentUser.verified = true;
          pendingVerification = null;
          await db.saveUser(currentUser);
          renderSecurityVerifyBox();
          renderAccountHero();
        } else {
          secSaveMsg.style.color = '#ff99a4';
          secSaveMsg.textContent = 'Invalid verification code.';
        }
      });
    });
  }

  function populateSettingsForms() {
    if (!currentUser) return;
    setDisplayName.value = currentUser.displayName || '';
    setUsername.value = currentUser.username || '';
    setEmail.value = currentUser.email || '';
    setRole.value = currentUser.role || '';
    setBio.value = currentUser.bio || '';
    setSelectedColor = currentUser.avatarColor || '#287a94';
    setSwatches.forEach((s) => s.classList.toggle('active', s.dataset.color === setSelectedColor));
    setAvatarStatus.textContent = currentUser.avatarBlob ? 'Custom avatar active' : 'Optional custom photo';

    const s = currentUser.settings || {};
    let customOpt = setSiteTheme.querySelector('option[value="custom-ai"]');
    if (s.customTheme) {
      if (!customOpt) {
        customOpt = document.createElement('option');
        customOpt.value = 'custom-ai';
        customOpt.textContent = 'AI Custom Theme';
        setSiteTheme.appendChild(customOpt);
      }
      setSiteTheme.value = 'custom-ai';
    } else {
      if (customOpt) customOpt.remove();
      setSiteTheme.value = s.siteTheme || 'steam-slate';
    }
    setEyeTheme.value = s.eyeTheme || 'ocean-gold';
    setGazeEnabled.checked = s.gazeEnabled !== false;
    setPlayIntro.checked = s.playIntro !== false;
    setMusicAutoplay.checked = s.musicAutoplay !== false;
    const vol = typeof s.musicVolume === 'number' ? s.musicVolume : 0.48;
    setMusicVolume.value = String(vol);
    setVolLabel.textContent = `${Math.round(vol * 100)}%`;
    renderSecurityVerifyBox();
  }

  setSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      setSwatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      setSelectedColor = sw.dataset.color;
    });
  });

  setAvatarFile.addEventListener('change', () => {
    setAvatarStatus.textContent = setAvatarFile.files[0] ? `Selected: ${setAvatarFile.files[0].name}` : 'Optional custom photo';
  });

  setMusicVolume.addEventListener('input', () => {
    const vol = parseFloat(setMusicVolume.value);
    setVolLabel.textContent = `${Math.round(vol * 100)}%`;
    music.setVolume(vol);
  });

  setSiteTheme.addEventListener('change', () => {
    if (setSiteTheme.value === 'custom-ai' && currentUser && currentUser.settings && currentUser.settings.customTheme) {
      applySiteTheme('custom-ai', currentUser.settings.customTheme);
    } else {
      applySiteTheme(setSiteTheme.value, null);
    }
  });

  setEyeTheme.addEventListener('change', () => {
    eyeRenderer.setTheme(setEyeTheme.value);
  });

  settingsProfileForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const nextEmail = setEmail.value.trim().toLowerCase();
    if (nextEmail !== currentUser.email) {
      currentUser.verified = false;
    }
    currentUser.displayName = setDisplayName.value.trim();
    currentUser.username = setUsername.value.trim().toLowerCase();
    currentUser.email = nextEmail;
    currentUser.role = setRole.value.trim();
    currentUser.bio = setBio.value.trim();
    currentUser.avatarColor = setSelectedColor;
    if (setAvatarFile.files[0]) {
      currentUser.avatarBlob = setAvatarFile.files[0];
      objectUrlCache.delete(`user:${currentUser.id}:avatar`);
    }
    await db.saveUser(currentUser);
    profileSaveMsg.textContent = 'Profile saved!';
    setTimeout(() => (profileSaveMsg.textContent = ''), 2500);
    refreshAll();
  });

  settingsPrefsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const keepCustom = setSiteTheme.value === 'custom-ai' && currentUser.settings && currentUser.settings.customTheme;
    currentUser.settings = {
      siteTheme: keepCustom ? 'custom-ai' : setSiteTheme.value,
      customTheme: keepCustom ? currentUser.settings.customTheme : null,
      eyeTheme: setEyeTheme.value,
      gazeEnabled: setGazeEnabled.checked,
      playIntro: setPlayIntro.checked,
      musicAutoplay: setMusicAutoplay.checked,
      musicVolume: parseFloat(setMusicVolume.value),
    };
    await db.saveUser(currentUser);
    applyUserPreferences(currentUser);
    prefsSaveMsg.textContent = 'Preferences applied!';
    setTimeout(() => (prefsSaveMsg.textContent = ''), 2500);
  });

  btnSettingsAi.addEventListener('click', () => (aiModal.hidden = false));
  btnReplayIntro.addEventListener('click', () => {
    const theme = currentUser && currentUser.settings ? currentUser.settings.eyeTheme : 'ocean-gold';
    introSequence.play(theme, () => {});
  });

  settingsSecurityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const curHash = await window.hashPassword(secCurrentPw.value);
    if (curHash !== currentUser.passwordHash) {
      secSaveMsg.style.color = '#ff99a4';
      secSaveMsg.textContent = 'Current password incorrect.';
      return;
    }
    if (secNewPw.value !== secConfirmPw.value) {
      secSaveMsg.style.color = '#ff99a4';
      secSaveMsg.textContent = 'New passwords do not match.';
      return;
    }
    currentUser.passwordHash = await window.hashPassword(secNewPw.value);
    await db.saveUser(currentUser);
    settingsSecurityForm.reset();
    secSaveMsg.style.color = '#56d364';
    secSaveMsg.textContent = 'Password updated!';
    setTimeout(() => (secSaveMsg.textContent = ''), 2500);
  });

  btnExportBackup.addEventListener('click', () => {
    if (!currentUser) return;
    const myProjects = projects
      .filter((p) => p.ownerId === currentUser.id)
      .map((p) => ({
        id: p.id,
        title: p.title,
        version: p.version,
        category: p.category,
        caption: p.caption,
        bio: p.bio,
        tags: p.tags,
        updatedAt: p.updatedAt,
        files: (p.files || []).map((f) => ({ name: f.name, size: f.size, type: f.type })),
      }));
    const payload = {
      exportedAt: new Date().toISOString(),
      account: {
        username: currentUser.username,
        displayName: currentUser.displayName,
        email: currentUser.email,
        verified: currentUser.verified,
        role: currentUser.role,
        bio: currentUser.bio,
        favorites: currentUser.favorites,
        settings: currentUser.settings,
      },
      projects: myProjects,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `irisvault_${currentUser.username}_backup.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  btnDeleteAccount.addEventListener('click', async () => {
    if (!currentUser) return;
    if (users.length <= 1) {
      secSaveMsg.style.color = '#ff99a4';
      secSaveMsg.textContent = 'Cannot delete the only remaining user account.';
      return;
    }
    const delId = currentUser.id;
    await db.deleteUser(delId);
    users = users.filter((u) => u.id !== delId);
    safeStorageRemove(SESSION_KEY);
    currentUser = users[0];
    showAuthOverlay('login');
  });

  function renderAccountPage() {
    renderAccountHero();
    renderAccountPastProjects();
    renderUsersGrid();
    if (currentAccTab === 'settings') populateSettingsForms();
  }

  btnAccNewProject.addEventListener('click', () => openPublishModal(null));
  btnAccAddUser.addEventListener('click', () => showAuthOverlay('register'));

  // ==================== AI APPEARANCE DESIGNER ====================
  function showAiResult(message, swatches = [], isError = false) {
    aiResultBox.hidden = false;
    aiResultMsg.style.color = isError ? '#ff99a4' : 'var(--text-main)';
    aiResultMsg.textContent = message;
    aiExtractedSwatches.innerHTML = swatches
      .map((hex) => `<span class="ai-swatch-chip" title="${escapeHtml(hex)}" style="background:${escapeHtml(hex)}"></span>`)
      .join('');
  }

  async function applyAiStyleObject(styleObj, msg) {
    applySiteTheme('custom-ai', styleObj.tokens);
    eyeRenderer.setTheme(styleObj.eyeTheme);
    if (currentUser) {
      currentUser.settings = currentUser.settings || {};
      currentUser.settings.customTheme = styleObj.tokens;
      currentUser.settings.eyeTheme = styleObj.eyeTheme;
      await db.saveUser(currentUser);
      if (currentView === 'account') populateSettingsForms();
    }
    showAiResult(msg, styleObj.swatches, false);
  }

  btnOpenAi.addEventListener('click', () => {
    aiResultBox.hidden = true;
    aiModal.hidden = false;
  });
  aiClose.addEventListener('click', () => (aiModal.hidden = true));
  aiDone.addEventListener('click', () => (aiModal.hidden = true));

  aiPromptForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const prompt = aiPromptInput.value.trim();
    if (!prompt) return;
    const res = window.AIAssistant.buildThemeFromPrompt(prompt);
    if (!res.ok) {
      showAiResult(res.message, [], true);
      return;
    }
    await applyAiStyleObject(res.style, res.message);
  });

  aiMediaInput.addEventListener('change', async () => {
    const file = aiMediaInput.files && aiMediaInput.files[0];
    if (!file) return;
    aiMediaStatus.textContent = `Analyzing "${file.name}"...`;
    try {
      const styleObj = await window.AIAssistant.extractStyleFromMediaFile(file);
      aiMediaStatus.textContent = `Extracted style from "${file.name}".`;
      await applyAiStyleObject(
        styleObj,
        `Applied realistic color palette from "${file.name}" and matched the Eye iris palette.`
      );
    } catch (err) {
      aiMediaStatus.textContent = 'Could not read that media file.';
      showAiResult(err.message || 'Unable to process media file.', [], true);
    }
  });

  aiResetTheme.addEventListener('click', async () => {
    applySiteTheme('steam-slate', null);
    eyeRenderer.setTheme('ocean-gold');
    if (currentUser) {
      currentUser.settings = currentUser.settings || {};
      currentUser.settings.siteTheme = 'steam-slate';
      currentUser.settings.customTheme = null;
      currentUser.settings.eyeTheme = 'ocean-gold';
      await db.saveUser(currentUser);
      if (currentView === 'account') populateSettingsForms();
    }
    showAiResult('Reset to default Steam Slate & Ocean Gold Eye theme.', ['#171d25', '#1b2838', '#16202d', '#66c0f4']);
  });

  // ==================== FEEDBACK & AI PRE-REVIEW ====================
  btnOpenFeedback.addEventListener('click', () => {
    fbAiResult.hidden = true;
    feedbackForm.reset();
    feedbackModal.hidden = false;
  });
  fbClose.addEventListener('click', () => (feedbackModal.hidden = true));
  fbCancel.addEventListener('click', () => (feedbackModal.hidden = true));

  feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const category = fbCategory.value;
    const title = fbTitle.value.trim();
    const message = fbMessage.value.trim();

    const review = window.AIAssistant.reviewFeedback(category, title, message);
    fbAiResult.hidden = false;

    if (!review.approved) {
      fbAiResult.style.color = '#ff99a4';
      fbAiResult.textContent = review.reason;
      return;
    }

    const record = {
      id: `fb-${Date.now()}`,
      author: currentUser ? `${currentUser.displayName} (@${currentUser.username})` : 'Guest',
      category,
      title,
      message,
      aiPriority: review.priority,
      aiSentiment: review.sentiment,
      aiSummary: review.summary,
      status: 'Forwarded to Developers',
      createdAt: Date.now(),
      dateStr: new Date().toLocaleString(),
    };

    await db.saveFeedback(record);
    feedbackList.unshift(record);
    fbAiResult.style.color = '#56d364';
    fbAiResult.innerHTML = `<strong>AI Review Approved &amp; Forwarded to Developers</strong><span>${escapeHtml(review.summary)}</span>`;
    feedbackForm.reset();
  });

  // ==================== HIDDEN DEVELOPER ADMIN ACCESS ====================
  let eyeClickCount = 0;
  let eyeClickTimer = null;

  brandEyeTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    eyeClickCount++;
    clearTimeout(eyeClickTimer);
    eyeClickTimer = setTimeout(() => {
      eyeClickCount = 0;
    }, 2200);
    if (eyeClickCount >= 5) {
      eyeClickCount = 0;
      openAdminGate();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.code === 'KeyA') {
      e.preventDefault();
      openAdminGate();
    } else if (e.key === 'Escape') {
      closeDetailModal();
      closePublishModal();
      aiModal.hidden = true;
      feedbackModal.hidden = true;
      installModal.hidden = true;
      adminGateModal.hidden = true;
      adminModal.hidden = true;
    }
  });

  function openAdminGate() {
    adminGateError.hidden = true;
    adminGateForm.reset();
    adminGateModal.hidden = false;
    setTimeout(() => adminPassInput.focus(), 50);
  }

  adminGateClose.addEventListener('click', () => (adminGateModal.hidden = true));
  adminGateCancel.addEventListener('click', () => (adminGateModal.hidden = true));

  adminGateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    adminGateError.hidden = true;
    const cfg = adminConfig || (await db.getAdminConfig());
    const enteredHash = await window.hashPassword(adminPassInput.value);
    if (enteredHash !== cfg.adminPassHash) {
      adminGateError.textContent = 'Invalid developer passphrase.';
      adminGateError.hidden = false;
      return;
    }
    adminGateModal.hidden = true;
    await openAdminPortal();
  });

  async function openAdminPortal() {
    feedbackList = await db.getAllFeedback();
    adminConfig = await db.getAdminConfig();
    renderAdminPortal();
    adminModal.hidden = false;
  }

  adminClose.addEventListener('click', () => (adminModal.hidden = true));

  adminTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      adminTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      Object.keys(admPanels).forEach((k) => {
        admPanels[k].hidden = k !== tab.dataset.admTab;
      });
    });
  });

  function renderAdminPortal() {
    admFbCount.textContent = feedbackList.length;
    admFeedbackList.innerHTML = feedbackList.length
      ? feedbackList
          .map(
            (fb) => `
          <div class="file-row" style="align-items:flex-start;">
            <div style="display:flex;flex-direction:column;gap:4px;">
              <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
                <span class="file-ext">${escapeHtml(fb.aiPriority || 'Normal')}</span>
                <strong style="color:var(--text-main);">${escapeHtml(fb.title)}</strong>
                <span class="meta-pill">${escapeHtml(fb.category)} · ${escapeHtml(fb.author)} · ${escapeHtml(fb.dateStr)}</span>
              </div>
              <div style="font-size:12.5px;color:var(--steam-cyan);">AI Summary: ${escapeHtml(fb.aiSummary)}</div>
              <div style="font-size:13px;color:var(--text-body);">${escapeHtml(fb.message)}</div>
            </div>
            <button type="button" class="btn-secondary btn-compact" data-fb-resolve="${escapeHtml(fb.id)}">${fb.status === 'Resolved' ? 'Resolved ✓' : 'Mark Resolved'}</button>
          </div>
        `
          )
          .join('')
      : '<p class="meta-pill">No user feedback submissions yet.</p>';

    admFeedbackList.querySelectorAll('[data-fb-resolve]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = feedbackList.find((x) => x.id === btn.dataset.fbResolve);
        if (!item) return;
        item.status = 'Resolved';
        await db.saveFeedback(item);
        renderAdminPortal();
      });
    });

    if (adminConfig) {
      admSenderEmail.value = adminConfig.senderEmail || 'developer@irisvault.local';
      admDeliveryMode.value = adminConfig.deliveryMode || 'demo';
      admEjsService.value = adminConfig.emailjsServiceId || '';
      admEjsTemplate.value = adminConfig.emailjsTemplateId || '';
      admEjsKey.value = adminConfig.emailjsPublicKey || '';
      admWebhookUrl.value = adminConfig.webhookUrl || '';
    }

    admModerationList.innerHTML = `
      <div style="margin-bottom:8px;font-size:12px;color:var(--steam-cyan);">Registered Users (${users.length})</div>
      ${users
        .map(
          (u) => `
          <div class="file-row">
            <div>
              <strong style="color:var(--text-main);">${escapeHtml(u.displayName)} (@${escapeHtml(u.username)})</strong>
              <div class="file-size">${escapeHtml(u.email)} · ${u.verified ? 'Verified' : 'Unverified'}</div>
            </div>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-secondary btn-compact" data-adm-verify="${escapeHtml(u.id)}">${u.verified ? 'Verified ✓' : 'Verify'}</button>
              ${users.length > 1 ? `<button type="button" class="btn-danger btn-compact" data-adm-del-u="${escapeHtml(u.id)}">Remove</button>` : ''}
            </div>
          </div>
        `
        )
        .join('')}
      <div style="margin:14px 0 8px;font-size:12px;color:var(--steam-cyan);">Published Projects (${projects.length})</div>
      ${projects
        .map(
          (p) => `
          <div class="file-row">
            <div>
              <strong style="color:var(--text-main);">${escapeHtml(p.title)}</strong>
              <div class="file-size">${escapeHtml(p.category)} · by ${escapeHtml(p.ownerName || 'Creator')}</div>
            </div>
            <button type="button" class="btn-danger btn-compact" data-adm-del-p="${escapeHtml(p.id)}">Delete Project</button>
          </div>
        `
        )
        .join('')}
    `;

    admModerationList.querySelectorAll('[data-adm-verify]').forEach((b) => {
      b.addEventListener('click', async () => {
        const u = users.find((x) => x.id === b.dataset.admVerify);
        if (!u) return;
        u.verified = true;
        await db.saveUser(u);
        renderAdminPortal();
        refreshAll();
      });
    });

    admModerationList.querySelectorAll('[data-adm-del-u]').forEach((b) => {
      b.addEventListener('click', async () => {
        const uid = b.dataset.admDelU;
        await db.deleteUser(uid);
        users = users.filter((x) => x.id !== uid);
        if (currentUser && currentUser.id === uid) currentUser = users[0];
        renderAdminPortal();
        refreshAll();
      });
    });

    admModerationList.querySelectorAll('[data-adm-del-p]').forEach((b) => {
      b.addEventListener('click', async () => {
        const pid = b.dataset.admDelP;
        await db.deleteProject(pid);
        projects = projects.filter((x) => x.id !== pid);
        renderAdminPortal();
        refreshAll();
      });
    });
  }

  admPanels.email.addEventListener('submit', async (e) => {
    e.preventDefault();
    const cfg = adminConfig || (await db.getAdminConfig());
    cfg.senderEmail = admSenderEmail.value.trim();
    cfg.deliveryMode = admDeliveryMode.value;
    cfg.emailjsServiceId = admEjsService.value.trim();
    cfg.emailjsTemplateId = admEjsTemplate.value.trim();
    cfg.emailjsPublicKey = admEjsKey.value.trim();
    cfg.webhookUrl = admWebhookUrl.value.trim();
    if (admNewPass.value.trim().length >= 4) {
      cfg.adminPassHash = await window.hashPassword(admNewPass.value.trim());
      admNewPass.value = '';
    }
    adminConfig = await db.saveAdminConfig(cfg);
    admConfigMsg.textContent = 'Developer config saved!';
    setTimeout(() => (admConfigMsg.textContent = ''), 2500);
  });

  // ==================== PROJECT DETAIL MODAL ====================
  function openDetailModal(projectId) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;

    const cover = getCoverUrl(proj);
    const video = getVideoUrl(proj);
    const gallery = getGalleryUrls(proj);
    const fav = isFavorite(proj.id);

    const mediaItems = [];
    if (video) mediaItems.push({ type: 'video', url: video });
    mediaItems.push({ type: 'image', url: cover });
    gallery.forEach((u) => mediaItems.push({ type: 'image', url: u }));

    const first = mediaItems[0];
    const files = proj.files || [];
    const totalBytes = files.reduce((sum, f) => sum + (f.size || 0), 0);

    detailContent.innerHTML = `
      <div class="detail-breadcrumb">All Projects &rsaquo; ${escapeHtml(proj.category)} &rsaquo; ${escapeHtml(proj.title)}</div>
      <div class="detail-header">
        <h2 id="detail-title">${escapeHtml(proj.title)}</h2>
      </div>

      <div class="detail-layout">
        <div class="detail-main">
          <div class="detail-media-stage" id="detail-stage">
            ${
              first.type === 'video'
                ? `<video src="${first.url}" controls autoplay loop playsinline></video>`
                : `<img src="${first.url}" alt="${escapeHtml(proj.title)}" />`
            }
          </div>

          <div class="detail-strip" id="detail-strip">
            ${mediaItems
              .map(
                (m, idx) => `
                <div class="strip-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
                  ${
                    m.type === 'video'
                      ? `<video src="${m.url}" muted preload="metadata"></video><span class="thumb-play-dot">▶</span>`
                      : `<img src="${m.url}" alt="Media ${idx + 1}" />`
                  }
                </div>
              `
              )
              .join('')}
          </div>

          <div class="detail-section">
            <h3>About This Project</h3>
            <p class="detail-bio">${escapeHtml(proj.bio || proj.caption)}</p>
          </div>

          <div class="detail-section">
            <h3>Attached Files &amp; Downloads (${files.length})</h3>
            <div class="file-list">
              ${
                files.length
                  ? files
                      .map(
                        (f, i) => `
                        <div class="file-row">
                          <div class="file-info">
                            <span class="file-ext">${escapeHtml(getFileExt(f.name))}</span>
                            <div>
                              <div class="file-name">${escapeHtml(f.name)}</div>
                              <div class="file-size">${formatBytes(f.size)}</div>
                            </div>
                          </div>
                          <button type="button" class="btn-secondary btn-download-file" data-file-idx="${i}">Download</button>
                        </div>
                      `
                      )
                      .join('')
                  : '<p class="meta-pill">No downloadable files attached yet. Click "Edit Project" to upload files.</p>'
              }
            </div>
          </div>
        </div>

        <aside class="detail-sidebar">
          <div class="sidebar-cover">
            <img src="${cover}" alt="${escapeHtml(proj.title)}" />
          </div>
          <p class="featured-caption">${escapeHtml(proj.caption)}</p>
          <div class="tag-row">${renderTagsHtml(proj.tags)}</div>

          <div class="sidebar-meta-table">
            <div class="meta-row"><span>Creator</span><strong>${escapeHtml(proj.ownerName || 'Creator')}</strong></div>
            <div class="meta-row"><span>Category</span><strong>${escapeHtml(proj.category)}</strong></div>
            <div class="meta-row"><span>Version</span><strong>${escapeHtml(proj.version || 'v1.0.0')}</strong></div>
            <div class="meta-row"><span>Updated</span><strong>${escapeHtml(proj.updatedAt || 'Today')}</strong></div>
            <div class="meta-row"><span>Demo Video</span><strong>${video ? 'Included' : 'None'}</strong></div>
            <div class="meta-row"><span>Total Package</span><strong>${files.length} files (${formatBytes(totalBytes)})</strong></div>
          </div>

          <div class="sidebar-actions">
            <button type="button" class="btn-fav-inline ${fav ? 'favorited' : ''}" id="btn-detail-fav">${fav ? '♥ Saved in Favorites' : '♡ Add to Favorites'}</button>
            ${
              files.length
                ? `<button type="button" class="btn-steam-green" id="btn-download-all">Download All Files (${files.length})</button>`
                : ''
            }
            <div class="sidebar-actions-row">
              <button type="button" class="btn-secondary" id="btn-edit-project">Edit Project</button>
              <button type="button" class="btn-danger" id="btn-delete-project">Delete</button>
            </div>
          </div>
        </aside>
      </div>
    `;

    const detailStage = document.getElementById('detail-stage');
    const stripItems = Array.from(document.querySelectorAll('#detail-strip .strip-item'));
    stripItems.forEach((el) => {
      el.addEventListener('click', () => {
        const item = mediaItems[Number(el.dataset.idx)];
        stripItems.forEach((s) => s.classList.remove('active'));
        el.classList.add('active');
        detailStage.innerHTML =
          item.type === 'video'
            ? `<video src="${item.url}" controls autoplay loop playsinline></video>`
            : `<img src="${item.url}" alt="${escapeHtml(proj.title)}" />`;
      });
    });

    detailContent.querySelectorAll('.btn-download-file').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.fileIdx);
        downloadFileItem(files[idx], proj, idx);
      });
    });

    const dlAll = document.getElementById('btn-download-all');
    if (dlAll) {
      dlAll.addEventListener('click', () => files.forEach((f, idx) => downloadFileItem(f, proj, idx)));
    }

    document.getElementById('btn-detail-fav').addEventListener('click', async () => {
      await toggleFavorite(proj.id);
      const nextFav = isFavorite(proj.id);
      const favBtn = document.getElementById('btn-detail-fav');
      if (favBtn) {
        favBtn.classList.toggle('favorited', nextFav);
        favBtn.textContent = nextFav ? '♥ Saved in Favorites' : '♡ Add to Favorites';
      }
    });

    document.getElementById('btn-edit-project').addEventListener('click', () => {
      closeDetailModal();
      openPublishModal(proj);
    });

    document.getElementById('btn-delete-project').addEventListener('click', async () => {
      await db.deleteProject(proj.id);
      projects = projects.filter((p) => p.id !== proj.id);
      closeDetailModal();
      refreshAll();
    });

    detailModal.hidden = false;
  }

  function closeDetailModal() {
    detailModal.hidden = true;
    const vid = detailContent.querySelector('video');
    if (vid) vid.pause();
  }

  // ==================== PUBLISH / EDIT MODAL ====================
  function openPublishModal(existing = null) {
    publishForm.reset();
    formId.value = existing ? existing.id : '';
    publishHeading.textContent = existing ? `Edit "${existing.title}"` : 'Publish Project to Showcase';

    if (existing) {
      formTitle.value = existing.title || '';
      formVersion.value = existing.version || 'v1.0.0';
      formCategory.value = existing.category || 'Desktop Apps';
      formTags.value = (existing.tags || []).join(', ');
      formCaption.value = existing.caption || '';
      formBio.value = existing.bio || '';
      formFeatured.checked = Boolean(existing.featured);
      coverStatus.textContent = 'Keeping existing cover unless replaced';
      videoStatus.textContent = getVideoUrl(existing) ? 'Keeping existing video unless replaced' : 'No video selected';
      galleryStatus.textContent = `${getGalleryUrls(existing).length} existing screenshots`;
      filesStatus.textContent = `${(existing.files || []).length} existing files (new files append)`;
    } else {
      coverStatus.textContent = 'Optional — auto-generates artwork if empty';
      videoStatus.textContent = 'No video selected';
      galleryStatus.textContent = '0 screenshots queued';
      filesStatus.textContent = '0 files queued';
    }

    publishModal.hidden = false;
  }

  function closePublishModal() {
    publishModal.hidden = true;
  }

  formCover.addEventListener('change', () => {
    coverStatus.textContent = formCover.files[0] ? `Selected: ${formCover.files[0].name}` : 'Optional';
  });
  formVideo.addEventListener('change', () => {
    const f = formVideo.files[0];
    videoStatus.textContent = f ? `Selected: ${f.name} (${formatBytes(f.size)})` : 'No video selected';
  });
  formGallery.addEventListener('change', () => {
    galleryStatus.textContent = `${formGallery.files.length} screenshot(s) selected`;
  });
  formFiles.addEventListener('change', () => {
    filesStatus.textContent = `${formFiles.files.length} file(s) selected`;
  });

  publishForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const editingId = formId.value;
    const existing = editingId ? projects.find((p) => p.id === editingId) : null;

    const title = formTitle.value.trim();
    const version = formVersion.value.trim() || 'v1.0.0';
    const category = formCategory.value;
    const tags = formTags.value.split(',').map((s) => s.trim()).filter(Boolean);
    const caption = formCaption.value.trim();
    const bio = formBio.value.trim();
    const featured = formFeatured.checked;

    const newCoverFile = formCover.files[0] || null;
    const newVideoFile = formVideo.files[0] || null;
    const newGalleryFiles = Array.from(formGallery.files || []);
    const newUploadFiles = Array.from(formFiles.files || []).map((f) => ({
      name: f.name,
      size: f.size,
      type: f.type || 'application/octet-stream',
      blob: f,
    }));

    const id = existing ? existing.id : `proj-${Date.now()}`;
    const today = new Date().toISOString().slice(0, 10);

    const projectRecord = {
      id,
      ownerId: existing ? existing.ownerId : currentUser ? currentUser.id : 'user-younes',
      ownerName: existing ? existing.ownerName : currentUser ? currentUser.displayName : 'Creator',
      title,
      version,
      category,
      featured,
      caption,
      bio,
      tags: tags.length ? tags : [category],
      updatedAt: today,
      createdAt: existing ? existing.createdAt : Date.now(),
      coverBlob: newCoverFile || (existing ? existing.coverBlob : null),
      coverUrl:
        !newCoverFile && existing
          ? existing.coverUrl
          : window.makeCoverSvg(title, caption.slice(0, 42), '#192a3e', '#0d141d', '#66c0f4'),
      videoBlob: newVideoFile || (existing ? existing.videoBlob : null),
      videoUrl: existing ? existing.videoUrl : '',
      videoName: newVideoFile ? newVideoFile.name : existing ? existing.videoName : '',
      galleryBlobs: newGalleryFiles.length
        ? [...(existing && existing.galleryBlobs ? existing.galleryBlobs : []), ...newGalleryFiles]
        : existing
        ? existing.galleryBlobs || []
        : [],
      galleryUrls: existing ? existing.galleryUrls || [] : [],
      files: existing ? [...(existing.files || []), ...newUploadFiles] : newUploadFiles,
    };

    objectUrlCache.delete(`${id}:cover`);
    objectUrlCache.delete(`${id}:video`);

    await db.saveProject(projectRecord);
    if (existing) projects = projects.map((p) => (p.id === id ? projectRecord : p));
    else projects.unshift(projectRecord);

    closePublishModal();
    refreshAll();
  });

  function refreshAll() {
    updateCounts();
    renderHeaderUser();
    renderFeatured();
    renderGrid();
    if (currentView === 'downloads') renderDownloads();
    if (currentView === 'favorites') renderFavorites();
    if (currentView === 'account') renderAccountPage();
  }

  // Filter & Modal events
  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.cat;
      renderGrid();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (currentView === 'downloads') renderDownloads();
    else renderGrid();
  });

  sortSelect.addEventListener('change', (e) => {
    sortMode = e.target.value;
    renderGrid();
  });

  featPrev.addEventListener('click', () => {
    featuredIndex -= 1;
    renderFeatured();
  });
  featNext.addEventListener('click', () => {
    featuredIndex += 1;
    renderFeatured();
  });

  btnOpenPublish.addEventListener('click', () => openPublishModal(null));
  publishClose.addEventListener('click', closePublishModal);
  publishCancel.addEventListener('click', closePublishModal);
  detailClose.addEventListener('click', closeDetailModal);

  detailModal.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
  publishModal.addEventListener('click', (e) => {
    if (e.target === publishModal) closePublishModal();
  });

  // Boot: Instant Login Screen (Zero Delay) OR Eye Intro -> Homepage when authenticated
  async function boot() {
    try {
      const [loadedProjects, loadedUsers, loadedFeedback, loadedConfig] = await Promise.all([
        db.getAllProjects(),
        db.getAllUsers(),
        db.getAllFeedback(),
        db.getAdminConfig(),
      ]);
      projects = loadedProjects;
      users = loadedUsers;
      feedbackList = loadedFeedback;
      adminConfig = loadedConfig;

      const savedUid = safeStorageGet(SESSION_KEY);
      const matchedUser = savedUid ? users.find((u) => u.id === savedUid) : null;

      if (!matchedUser) {
        // Show login screen immediately with zero delay
        refreshAll();
        showAuthOverlay('login');
        return;
      }

      currentUser = matchedUser;
      applyUserPreferences(matchedUser);
      refreshAll();
      hideAuthOverlay();

      const shouldPlayIntro = !matchedUser.settings || matchedUser.settings.playIntro !== false;
      const introTheme = matchedUser.settings ? matchedUser.settings.eyeTheme : 'ocean-gold';
      if (shouldPlayIntro) {
        introSkip.onclick = () => introSequence.finish();
        introSequence.play(introTheme, () => {});
      }
    } catch (err) {
      console.error('Boot fallback triggered:', err);
      introSequence.finish();
      showAuthOverlay('login');
    }
  }

  boot();
})();
