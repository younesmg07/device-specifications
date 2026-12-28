(() => {
  'use strict';

  const IS_PRODUCTION = true;
  const SESSION_KEY = 'irisvault_session_uid';
  const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
  const MAX_VIDEO_BYTES = 100 * 1024 * 1024;
  const MAX_FILE_BYTES = 50 * 1024 * 1024;

  function safeStorageGet(k) {
    try { return localStorage.getItem(k); } catch (_) { return null; }
  }
  function safeStorageSet(k, v) {
    try { localStorage.setItem(k, v); } catch (_) {}
  }
  function safeStorageRemove(k) {
    try { localStorage.removeItem(k); } catch (_) {}
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isSafeUrl(url) {
    const s = String(url || '').trim();
    if (!s) return false;
    return (
      s.startsWith('blob:') ||
      s.startsWith('https://') ||
      s.startsWith('http://') ||
      s.startsWith('data:image/') ||
      s.startsWith('data:video/')
    );
  }

  function safeHexColor(color, fallback = '#287a94') {
    const c = String(color || '').trim();
    return /^#[0-9a-fA-F]{6}$/.test(c) ? c : fallback;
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
  const { t, setLanguage, getLanguage, applyTranslationsToDom } = window.I18N;

  // Intro & Auth DOM
  const introSkip = document.getElementById('intro-skip');
  const authOverlay = document.getElementById('auth-overlay');
  const authLangToggle = document.getElementById('auth-lang-toggle');
  const authBtnBgm = document.getElementById('auth-btn-bgm');
  const authBgmBars = document.getElementById('auth-bgm-bars');
  const authBgmLabel = document.getElementById('auth-bgm-label');
  const authTabs = Array.from(document.querySelectorAll('.auth-tab'));
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const loginIdentity = document.getElementById('login-identity');
  const loginPassword = document.getElementById('login-password');
  const loginError = document.getElementById('login-error');

  const regDisplay = document.getElementById('reg-display');
  const regUsername = document.getElementById('reg-username');
  const regEmail = document.getElementById('reg-email');
  const regSendCode = document.getElementById('reg-send-code');
  const regCodeField = document.getElementById('reg-code-field');
  const regVerifyCode = document.getElementById('reg-verify-code');
  const regVerifyNotice = document.getElementById('reg-verify-notice');
  const regRole = document.getElementById('reg-role');
  const regBio = document.getElementById('reg-bio');
  const regPassword = document.getElementById('reg-password');
  const regConfirm = document.getElementById('reg-confirm');
  const regSwatches = Array.from(document.querySelectorAll('#reg-swatches .swatch'));
  const registerError = document.getElementById('register-error');
  const regSubmitBtn = document.getElementById('reg-submit-btn');

  // Header & Nav DOM
  const brandEyeTrigger = document.getElementById('brand-eye-trigger');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navDlCount = document.getElementById('nav-dl-count');
  const navFavCount = document.getElementById('nav-fav-count');
  const searchInput = document.getElementById('search-input');
  const btnLangToggle = document.getElementById('btn-lang-toggle');
  const btnOpenAi = document.getElementById('btn-open-ai');
  const btnOpenFeedback = document.getElementById('btn-open-feedback');
  const btnInstallApp = document.getElementById('btn-install-app');
  const btnNotifications = document.getElementById('btn-notifications');
  const notifBadge = document.getElementById('notif-badge');
  const notifDropdown = document.getElementById('notif-dropdown');
  const notifList = document.getElementById('notif-list');
  const btnMarkAllRead = document.getElementById('btn-mark-all-read');
  const btnBgm = document.getElementById('btn-bgm');
  const bgmBars = document.getElementById('bgm-bars');
  const bgmLabel = document.getElementById('bgm-label');
  const btnOpenPublish = document.getElementById('btn-open-publish');

  const btnUserMenu = document.getElementById('btn-user-menu');
  const userDropdown = document.getElementById('user-dropdown');
  const headerAvatar = document.getElementById('header-avatar');
  const headerUsername = document.getElementById('header-username');
  const ddDisplayName = document.getElementById('dd-display-name');
  const ddEmail = document.getElementById('dd-email');
  const ddUserList = document.getElementById('dd-user-list');
  const toastStack = document.getElementById('toast-stack');

  // Views
  const views = {
    store: document.getElementById('view-store'),
    feed: document.getElementById('view-feed'),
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

  // Feed & Comments DOM
  const feedContainer = document.getElementById('feed-container');
  const commentsDrawer = document.getElementById('comments-drawer');
  const commentsDrawerTitle = document.getElementById('comments-drawer-title');
  const commentsClose = document.getElementById('comments-close');
  const commentsList = document.getElementById('comments-list');
  const commentsForm = document.getElementById('comments-form');
  const commentInput = document.getElementById('comment-input');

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

  // Account DOM
  const accountHeroCard = document.getElementById('account-hero-card');
  const accountTabs = Array.from(document.querySelectorAll('#account-tabs .cat-tab'));
  const accPanels = {
    'past-projects': document.getElementById('acc-panel-past-projects'),
    users: document.getElementById('acc-panel-users'),
  };
  const accountProjectsGrid = document.getElementById('account-projects-grid');
  const usersGrid = document.getElementById('users-grid');
  const btnAccNewProject = document.getElementById('btn-acc-new-project');
  const btnAccAddUser = document.getElementById('btn-acc-add-user');
  const btnAccOpenSettings = document.getElementById('btn-acc-open-settings');

  // Standalone Settings Modal DOM
  const settingsModal = document.getElementById('settings-modal');
  const settingsClose = document.getElementById('settings-close');
  const settingsNavBtns = Array.from(document.querySelectorAll('#settings-sidebar .settings-nav-btn'));
  const settingsPanels = Array.from(document.querySelectorAll('[data-set-panel]'));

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

  const settingsAppearanceForm = document.getElementById('settings-appearance-form');
  const setSiteTheme = document.getElementById('set-site-theme');
  const setEyeTheme = document.getElementById('set-eye-theme');
  const setGazeEnabled = document.getElementById('set-gaze-enabled');
  const setPlayIntro = document.getElementById('set-play-intro');
  const btnSettingsAi = document.getElementById('btn-settings-ai');
  const btnReplayIntro = document.getElementById('btn-replay-intro');
  const appearanceSaveMsg = document.getElementById('appearance-save-msg');

  const settingsAudioForm = document.getElementById('settings-audio-form');
  const setMusicAutoplay = document.getElementById('set-music-autoplay');
  const setMusicMuted = document.getElementById('set-music-muted');
  const setMusicVolume = document.getElementById('set-music-volume');
  const setVolLabel = document.getElementById('set-vol-label');
  const setAudioUpload = document.getElementById('set-audio-upload');
  const setAudioStatus = document.getElementById('set-audio-status');
  const audioSaveMsg = document.getElementById('audio-save-msg');

  const settingsSecurityForm = document.getElementById('settings-security-form');
  const secVerifyBox = document.getElementById('sec-verify-box');
  const secCurrentPw = document.getElementById('sec-current-pw');
  const secNewPw = document.getElementById('sec-new-pw');
  const secConfirmPw = document.getElementById('sec-confirm-pw');
  const secSaveMsg = document.getElementById('sec-save-msg');
  const btnSettingsInstall = document.getElementById('btn-settings-install');
  const btnExportBackup = document.getElementById('btn-export-backup');
  const btnDeleteAccount = document.getElementById('btn-delete-account');

  const setLanguageSelect = document.getElementById('set-language-select');

  const settingsAiForm = document.getElementById('settings-ai-form');
  const setOllamaEnabled = document.getElementById('set-ollama-enabled');
  const setOllamaUrl = document.getElementById('set-ollama-url');
  const btnFetchOllama = document.getElementById('btn-fetch-ollama');
  const setOllamaModel = document.getElementById('set-ollama-model');
  const ollamaStatusMsg = document.getElementById('ollama-status-msg');
  const aiSettingsMsg = document.getElementById('ai-settings-msg');

  // Detail & Publish Modals
  const detailModal = document.getElementById('detail-modal');
  const detailClose = document.getElementById('detail-close');
  const detailContent = document.getElementById('detail-content');

  const publishModal = document.getElementById('publish-modal');
  const publishClose = document.getElementById('publish-close');
  const publishCancel = document.getElementById('publish-cancel');
  const publishHeading = document.getElementById('publish-heading');
  const publishForm = document.getElementById('publish-form');
  const publishError = document.getElementById('publish-error');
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

  // AI Chat Modal DOM
  const aiModal = document.getElementById('ai-modal');
  const aiClose = document.getElementById('ai-close');
  const aiEngineBadge = document.getElementById('ai-engine-badge');
  const aiOpenSettings = document.getElementById('ai-open-settings');
  const aiResetTheme = document.getElementById('ai-reset-theme');
  const aiClearChat = document.getElementById('ai-clear-chat');
  const aiChatMessages = document.getElementById('ai-chat-messages');
  const aiQuickChips = document.getElementById('ai-quick-chips');
  const aiChatForm = document.getElementById('ai-chat-form');
  const aiChatInput = document.getElementById('ai-chat-input');
  const aiMediaInput = document.getElementById('ai-media-input');

  // Feedback & Install DOM
  const feedbackModal = document.getElementById('feedback-modal');
  const fbClose = document.getElementById('fb-close');
  const fbCancel = document.getElementById('fb-cancel');
  const feedbackForm = document.getElementById('feedback-form');
  const fbCategory = document.getElementById('fb-category');
  const fbTitle = document.getElementById('fb-title');
  const fbMessage = document.getElementById('fb-message');
  const fbAiResult = document.getElementById('fb-ai-result');

  const installModal = document.getElementById('install-modal');
  const installClose = document.getElementById('install-close');
  const installOk = document.getElementById('install-ok');
  const installEnvNote = document.getElementById('install-env-note');

  // Hidden Admin Gate & Portal DOM
  const adminGateModal = document.getElementById('admin-gate-modal');
  const adminGateClose = document.getElementById('admin-gate-close');
  const adminGateCancel = document.getElementById('admin-gate-cancel');
  const adminGateForm = document.getElementById('admin-gate-form');
  const adminGateDesc = document.getElementById('admin-gate-desc');
  const adminPassInput = document.getElementById('admin-pass-input');
  const adminPassConfirmWrap = document.getElementById('admin-pass-confirm-wrap');
  const adminPassConfirm = document.getElementById('admin-pass-confirm');
  const adminGateError = document.getElementById('admin-gate-error');
  const adminGateSubmit = document.getElementById('admin-gate-submit');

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

  // App State
  let projects = [];
  let users = [];
  let follows = [];
  let likes = [];
  let comments = [];
  let notifications = [];
  let feedbackList = [];
  let chatMessages = [];
  let adminConfig = null;
  let isAdminSession = false;
  let currentUser = null;
  let currentView = 'store';
  let currentAccTab = 'past-projects';
  let currentSettingsTab = 'profile';
  let activeCommentProjectId = null;
  let dlFilter = 'all';
  let featuredIndex = 0;
  let activeCategory = 'All';
  let searchQuery = '';
  let sortMode = 'newest';
  let regSelectedColor = '#287a94';
  let setSelectedColor = '#287a94';
  let pendingVerification = null;
  let deferredInstallPrompt = null;
  const objectUrlCache = new Map();

  // ==================== EYE & PWA ====================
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
        ? 'Note: One-click browser install prompts require serving over http://localhost or https://.'
        : 'Tip: In Chrome or Edge, you can also click the Install icon in the address bar.';
    installModal.hidden = false;
  }

  btnInstallApp.addEventListener('click', triggerInstallApp);
  btnSettingsInstall.addEventListener('click', triggerInstallApp);
  installClose.addEventListener('click', () => (installModal.hidden = true));
  installOk.addEventListener('click', () => (installModal.hidden = true));

  // ==================== TOASTS & NOTIFICATIONS ====================
  function showToast(text) {
    const el = document.createElement('div');
    el.className = 'toast-item';
    el.textContent = text;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 3400);
  }

  async function pushNotification(targetUserId, type, project = null) {
    if (!currentUser || !targetUserId || targetUserId === currentUser.id) return;
    const notif = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      targetUserId,
      actorId: currentUser.id,
      actorName: currentUser.displayName,
      type,
      projectId: project ? project.id : '',
      projectTitle: project ? project.title : '',
      read: false,
      createdAt: Date.now(),
    };
    await db.saveNotification(notif);
    notifications.unshift(notif);
    renderNotifications();
  }

  function formatNotifText(n) {
    const actor = n.actorName || 'Someone';
    if (n.type === 'follow') return `${actor} ${t('notifFollow')}`;
    if (n.type === 'like') return `${actor} ${t('notifLike')} "${n.projectTitle}"`;
    if (n.type === 'favorite') return `${actor} ${t('notifFavorite')} "${n.projectTitle}"`;
    if (n.type === 'comment') return `${actor} ${t('notifComment')} "${n.projectTitle}"`;
    return `${actor} interacted with your content`;
  }

  function renderNotifications() {
    if (!currentUser) {
      notifBadge.hidden = true;
      notifList.innerHTML = '';
      return;
    }
    const mine = notifications.filter((n) => n.targetUserId === currentUser.id);
    const unreadCount = mine.filter((n) => !n.read).length;
    notifBadge.hidden = unreadCount === 0;
    notifBadge.textContent = String(unreadCount);

    notifList.innerHTML = mine.length
      ? mine
          .slice(0, 20)
          .map(
            (n) => `
          <button type="button" class="notif-item ${n.read ? '' : 'unread'}" data-nid="${escapeHtml(n.id)}" data-proj-id="${escapeHtml(n.projectId || '')}">
            <span>${escapeHtml(formatNotifText(n))}</span>
            <small>${escapeHtml(new Date(n.createdAt).toLocaleString())}</small>
          </button>
        `
          )
          .join('')
      : `<p class="meta-pill" style="padding:12px;text-align:center;">${escapeHtml(t('noNotifications'))}</p>`;

    notifList.querySelectorAll('.notif-item').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = notifications.find((x) => x.id === btn.dataset.nid);
        if (item && !item.read) {
          item.read = true;
          await db.saveNotification(item);
          renderNotifications();
        }
        notifDropdown.hidden = true;
        if (btn.dataset.projId) openDetailModal(btn.dataset.projId);
      });
    });
  }

  btnNotifications.addEventListener('click', (e) => {
    e.stopPropagation();
    userDropdown.hidden = true;
    notifDropdown.hidden = !notifDropdown.hidden;
  });

  btnMarkAllRead.addEventListener('click', async (e) => {
    e.stopPropagation();
    if (!currentUser) return;
    const mine = notifications.filter((n) => n.targetUserId === currentUser.id && !n.read);
    for (const n of mine) {
      n.read = true;
      await db.saveNotification(n);
    }
    renderNotifications();
  });

  // ==================== MUSIC SYNC ACROSS ALL PAGES ====================
  function updateMusicButtons(playing, muted) {
    const isOff = muted || !playing;
    const label = muted ? t('musicMuted') : t('musicOn');
    bgmBars.classList.toggle('paused', isOff);
    bgmLabel.textContent = label;
    authBgmBars.classList.toggle('paused', isOff);
    authBgmLabel.textContent = label;
    if (setMusicMuted) setMusicMuted.checked = Boolean(muted);
  }

  music.onStateChange = ({ playing, muted }) => updateMusicButtons(playing, muted);
  updateMusicButtons(music.isPlaying, music.muted);

  btnBgm.addEventListener('click', () => music.toggleMute());
  authBtnBgm.addEventListener('click', () => music.toggleMute());

  // ==================== LANGUAGE / RTL SWITCHING ====================
  async function applyAppLanguage(lang, persistToUser = true) {
    const actual = setLanguage(lang);
    btnLangToggle.textContent = actual === 'ar' ? 'EN / العربية' : 'EN / ع';
    authLangToggle.textContent = actual === 'ar' ? 'English' : 'العربية';
    if (setLanguageSelect) setLanguageSelect.value = actual;

    if (persistToUser && currentUser) {
      currentUser.settings = currentUser.settings || {};
      currentUser.settings.language = actual;
      await db.saveUser(currentUser);
    }
    updateMusicButtons(music.isPlaying, music.muted);
    refreshAll();
  }

  btnLangToggle.addEventListener('click', () => applyAppLanguage(getLanguage() === 'en' ? 'ar' : 'en', true));
  authLangToggle.addEventListener('click', () => applyAppLanguage(getLanguage() === 'en' ? 'ar' : 'en', false));
  setLanguageSelect.addEventListener('change', () => applyAppLanguage(setLanguageSelect.value, true));

  // ==================== THEME ENGINE ====================
  const THEME_EYE_BG = {
    'steam-slate': { hex: '#0a1017', rgb: [10, 16, 23] },
    'obsidian-emerald': { hex: '#070d0b', rgb: [7, 13, 11] },
    'midnight-crimson': { hex: '#0b0609', rgb: [11, 6, 9] },
    'amber-studio': { hex: '#0c0907', rgb: [12, 9, 7] },
    'nordic-daylight': { hex: '#142030', rgb: [20, 32, 48] },
  };

  function hexToRgbArray(hex) {
    const clean = safeHexColor(hex, '#0a1017').slice(1);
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
      root.style.setProperty('--steam-header', safeHexColor(customTokens.header, '#0e141c'));
      root.style.setProperty('--steam-bg', safeHexColor(customTokens.bg, '#101824'));
      root.style.setProperty('--steam-bg-top', safeHexColor(customTokens.cardHover, '#1a2a3f'));
      root.style.setProperty('--steam-bg-bottom', safeHexColor(customTokens.deep, '#0a1017'));
      root.style.setProperty('--steam-deep', safeHexColor(customTokens.deep, '#0a1017'));
      root.style.setProperty('--steam-card', safeHexColor(customTokens.card, '#15202e'));
      root.style.setProperty('--steam-card-hover', safeHexColor(customTokens.cardHover, '#1c2a3c'));
      root.style.setProperty('--steam-cyan', safeHexColor(customTokens.accent, '#58b9f5'));
      root.style.setProperty('--text-main', safeHexColor(customTokens.textMain, '#eef4fb'));
      root.style.setProperty('--text-body', safeHexColor(customTokens.textBody, '#c4d3e3'));
      eyeRenderer.setBackgroundColor(safeHexColor(customTokens.deep, '#0a1017'), hexToRgbArray(customTokens.deep));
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
    if (s.language && s.language !== getLanguage()) {
      setLanguage(s.language);
    }
    updateAiEngineBadge();
  }

  // ==================== HELPERS ====================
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

  function resolveBlobUrl(key, blobOrUrl) {
    if (!blobOrUrl) return '';
    if (typeof blobOrUrl === 'string') return isSafeUrl(blobOrUrl) ? blobOrUrl : '';
    if (objectUrlCache.has(key)) return objectUrlCache.get(key);
    const url = URL.createObjectURL(blobOrUrl);
    objectUrlCache.set(key, url);
    return url;
  }

  function getCoverUrl(proj) {
    if (proj.coverBlob) return resolveBlobUrl(`${proj.id}:cover`, proj.coverBlob);
    const u = proj.coverUrl || window.makeCoverSvg(proj.title, proj.category, '#18283b', '#0d141d', '#66c0f4');
    return isSafeUrl(u) ? u : '';
  }

  function getVideoUrl(proj) {
    if (proj.videoBlob) return resolveBlobUrl(`${proj.id}:video`, proj.videoBlob);
    return isSafeUrl(proj.videoUrl) ? proj.videoUrl : '';
  }

  function getGalleryUrls(proj) {
    const list = [];
    if (Array.isArray(proj.galleryBlobs)) {
      proj.galleryBlobs.forEach((b, idx) => {
        const u = resolveBlobUrl(`${proj.id}:gal:${idx}`, b);
        if (u) list.push(u);
      });
    }
    if (Array.isArray(proj.galleryUrls)) {
      proj.galleryUrls.forEach((u) => {
        if (isSafeUrl(u)) list.push(u);
      });
    }
    return list;
  }

  function getUserAvatarHtml(user) {
    if (!user) return '?';
    if (user.avatarBlob) {
      const src = resolveBlobUrl(`user:${user.id}:avatar`, user.avatarBlob);
      if (isSafeUrl(src)) {
        return `<img src="${escapeHtml(src)}" alt="${escapeHtml(user.displayName)}" />`;
      }
    }
    return escapeHtml((user.displayName || user.username || '?')[0].toUpperCase());
  }

  function getFileExt(name) {
    const parts = String(name || '').split('.');
    return parts.length > 1 ? parts.pop().slice(0, 8) : 'FILE';
  }

  function canEditProject(proj) {
    return Boolean(currentUser && proj && (proj.ownerId === currentUser.id || isAdminSession));
  }

  function canDeleteComment(comment) {
    return Boolean(currentUser && comment && (comment.userId === currentUser.id || isAdminSession));
  }

  // ==================== SOCIAL HELPERS (FOLLOWS / LIKES / FAVORITES / COMMENTS) ====================
  function isFavorite(projectId) {
    return Boolean(currentUser && Array.isArray(currentUser.favorites) && currentUser.favorites.includes(projectId));
  }

  async function toggleFavorite(projectId) {
    if (!currentUser) return;
    const favs = new Set(currentUser.favorites || []);
    const adding = !favs.has(projectId);
    if (adding) favs.add(projectId);
    else favs.delete(projectId);
    currentUser.favorites = Array.from(favs);
    await db.saveUser(currentUser);

    if (adding) {
      const proj = projects.find((p) => p.id === projectId);
      if (proj) {
        await pushNotification(proj.ownerId, 'favorite', proj);
        showToast(`${t('savedBtn')}: "${proj.title}"`);
      }
    }
    refreshAll();
  }

  function isFollowing(targetUserId) {
    if (!currentUser || !targetUserId) return false;
    return follows.some((f) => f.followerId === currentUser.id && f.targetUserId === targetUserId);
  }

  function getFollowerCount(userId) {
    return follows.filter((f) => f.targetUserId === userId).length;
  }

  function getFollowingCount(userId) {
    return follows.filter((f) => f.followerId === userId).length;
  }

  async function toggleFollow(targetUserId) {
    if (!currentUser || !targetUserId || targetUserId === currentUser.id) return;
    const id = `${currentUser.id}::${targetUserId}`;
    if (isFollowing(targetUserId)) {
      await db.deleteFollow(id);
      follows = follows.filter((f) => f.id !== id);
    } else {
      const rec = { id, followerId: currentUser.id, targetUserId, createdAt: Date.now() };
      await db.saveFollow(rec);
      follows.push(rec);
      await pushNotification(targetUserId, 'follow', null);
      const targetUser = users.find((u) => u.id === targetUserId);
      if (targetUser) showToast(`${t('feedFollowing')} @${targetUser.username}`);
    }
    refreshAll();
  }

  function isLiked(projectId) {
    if (!currentUser) return false;
    return likes.some((l) => l.userId === currentUser.id && l.projectId === projectId);
  }

  function getLikeCount(projectId) {
    return likes.filter((l) => l.projectId === projectId).length;
  }

  async function toggleLike(projectId) {
    if (!currentUser) return;
    const id = `${currentUser.id}::${projectId}`;
    if (isLiked(projectId)) {
      await db.deleteLike(id);
      likes = likes.filter((l) => l.id !== id);
    } else {
      const rec = { id, userId: currentUser.id, projectId, createdAt: Date.now() };
      await db.saveLike(rec);
      likes.push(rec);
      const proj = projects.find((p) => p.id === projectId);
      if (proj) await pushNotification(proj.ownerId, 'like', proj);
    }
    refreshAll();
  }

  function getProjectComments(projectId) {
    return comments.filter((c) => c.projectId === projectId);
  }

  async function downloadFileItem(fileObj, proj, idx) {
    let url = '';
    if (fileObj.blob) {
      url = resolveBlobUrl(`${proj.id}:file:${idx}:${fileObj.name}`, fileObj.blob);
    } else if (isSafeUrl(fileObj.dataUrl)) {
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
  function isEmailRelayConfigured() {
    const cfg = adminConfig;
    if (!cfg) return false;
    if (cfg.deliveryMode === 'emailjs') {
      return Boolean(cfg.emailjsServiceId && cfg.emailjsTemplateId && cfg.emailjsPublicKey);
    }
    if (cfg.deliveryMode === 'webhook') {
      return Boolean(cfg.webhookUrl && window.AIAssistant.isSafeHttpUrl(cfg.webhookUrl));
    }
    return false;
  }

  async function dispatchVerificationCode(targetEmail) {
    const code = window.generateSecureOtp();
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
            sent: true,
            text: `Verification code sent from ${fromEmail} to ${targetEmail}. Please check your inbox.`,
          };
        }
      } catch (_) {}
    }

    if (cfg.deliveryMode === 'webhook' && cfg.webhookUrl && window.AIAssistant.isSafeHttpUrl(cfg.webhookUrl)) {
      try {
        const res = await fetch(cfg.webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ to: targetEmail, from: fromEmail, code }),
        });
        if (res.ok) {
          return {
            ok: true,
            sent: true,
            text: `Verification code sent via relay from ${fromEmail} to ${targetEmail}. Please check your inbox.`,
          };
        }
      } catch (_) {}
    }

    // Production security: NEVER render or leak the verification code on screen!
    if (IS_PRODUCTION) {
      return {
        ok: false,
        sent: false,
        text: `Live email delivery is not configured yet in Developer Admin (EmailJS or Webhook). Your account can be registered as Unverified until a developer configures the email relay.`,
      };
    }

    return { ok: true, sent: true, text: `Verification code dispatched to ${targetEmail}.` };
  }

  // ==================== AUTH & MULTI-USER ====================
  async function setActiveUser(user, openView = null, withIntro = false) {
    currentUser = user;
    safeStorageSet(SESSION_KEY, user.id);
    applyUserPreferences(user);
    hideAuthOverlay();
    chatMessages = await db.getChatHistory(user.id);
    renderChatMessages();
    if (openView) switchView(openView);
    refreshAll();

    if (withIntro && (!user.settings || user.settings.playIntro !== false)) {
      const theme = user.settings ? user.settings.eyeTheme : 'ocean-gold';
      introSkip.onclick = () => introSequence.finish();
      introSequence.play(theme, () => {});
    }
  }

  function syncRegisterVerificationUi() {
    const relayReady = isEmailRelayConfigured();
    regCodeField.hidden = !relayReady;
    regVerifyCode.required = relayReady;
    regSubmitBtn.setAttribute('data-i18n', relayReady ? 'verifyAndCreateBtn' : 'createAccountBtn');
    regSubmitBtn.textContent = t(relayReady ? 'verifyAndCreateBtn' : 'createAccountBtn');
  }

  function showAuthOverlay(defaultTab = 'login') {
    authOverlay.hidden = false;
    authBg.start();
    switchAuthTab(defaultTab);
    syncRegisterVerificationUi();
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
    if (tab === 'register') syncRegisterVerificationUi();
  }

  authTabs.forEach((btn) => {
    btn.addEventListener('click', () => switchAuthTab(btn.dataset.authTab));
  });

  regSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      regSwatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      regSelectedColor = safeHexColor(sw.dataset.color, '#287a94');
    });
  });

  regSendCode.addEventListener('click', async () => {
    registerError.hidden = true;
    const email = regEmail.value.trim();
    if (!email || !email.includes('@')) {
      registerError.textContent = t('errInvalidEmail');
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

    const candidate = users.find(
      (u) => u.username.toLowerCase() === ident || u.email.toLowerCase() === ident
    );
    const valid = candidate ? await window.verifyPassword(pw, candidate.passwordHash) : false;

    if (!valid) {
      loginError.textContent = t('errInvalidLogin');
      loginError.hidden = false;
      return;
    }
    loginForm.reset();
    await setActiveUser(candidate, null, true);
  });

  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    registerError.hidden = true;
    const displayName = regDisplay.value.trim();
    const username = regUsername.value.trim().toLowerCase();
    const email = regEmail.value.trim().toLowerCase();
    const enteredCode = regVerifyCode.value.trim();
    const role = regRole.value.trim() || 'Creator & Developer';
    const bio = regBio.value.trim() || 'Building and sharing releases on IRISVAULT.';
    const pw = regPassword.value;
    const confirm = regConfirm.value;

    const relayReady = isEmailRelayConfigured();
    let isVerified = false;

    if (relayReady) {
      if (!pendingVerification || pendingVerification.email !== email) {
        registerError.textContent = t('errVerifyRequired');
        registerError.hidden = false;
        return;
      }
      if (Date.now() > pendingVerification.expiresAt) {
        registerError.textContent = t('errVerifyExpired');
        registerError.hidden = false;
        return;
      }
      if (enteredCode !== pendingVerification.code) {
        registerError.textContent = t('errVerifyWrong');
        registerError.hidden = false;
        return;
      }
      isVerified = true;
    }

    if (pw.length < 6) {
      registerError.textContent = t('errPasswordShort');
      registerError.hidden = false;
      return;
    }
    if (pw !== confirm) {
      registerError.textContent = t('errPasswordMismatch');
      registerError.hidden = false;
      return;
    }
    if (users.some((u) => u.username.toLowerCase() === username || u.email.toLowerCase() === email)) {
      registerError.textContent = t('errUserExists');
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
      avatarColor: safeHexColor(regSelectedColor, '#287a94'),
      avatarBlob: null,
      passwordHash,
      verified: isVerified,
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
        language: getLanguage(),
        ollamaEnabled: false,
        ollamaUrl: 'http://localhost:11434',
        ollamaModel: '',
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
    notifDropdown.hidden = true;
    const nextOpen = userDropdown.hidden;
    userDropdown.hidden = !nextOpen;
    btnUserMenu.setAttribute('aria-expanded', String(nextOpen));
  });

  window.addEventListener('click', () => {
    userDropdown.hidden = true;
    notifDropdown.hidden = true;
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
      openSettingsModal('profile');
    } else if (action === 'favorites') {
      switchView('favorites');
    } else if (action === 'downloads') {
      switchView('downloads');
    } else if (action === 'add-user') {
      showAuthOverlay('register');
    } else if (action === 'logout') {
      safeStorageRemove(SESSION_KEY);
      currentUser = null;
      isAdminSession = false;
      showAuthOverlay('login');
    }
  });

  function renderHeaderUser() {
    if (!currentUser) return;
    headerAvatar.style.background = safeHexColor(currentUser.avatarColor, '#287a94');
    headerAvatar.innerHTML = getUserAvatarHtml(currentUser);
    headerUsername.textContent = `@${currentUser.username}`;
    ddDisplayName.textContent = currentUser.displayName;
    ddEmail.textContent = currentUser.email;

    if (IS_PRODUCTION) {
      // Production: only switch via Sign Out / Login with password unless admin or own active session
      ddUserList.innerHTML = `<div class="dd-item" style="opacity:0.75;cursor:default;"><span>${escapeHtml(currentUser.displayName)}</span><span>●</span></div>`;
    } else {
      ddUserList.innerHTML = users
        .map(
          (u) => `
          <button type="button" class="dd-item" data-switch-uid="${escapeHtml(u.id)}">
            <span>${escapeHtml(u.displayName)} (@${escapeHtml(u.username)})</span>
            <span>${u.id === currentUser.id ? '●' : ''}</span>
          </button>
        `
        )
        .join('');
    }
  }

  // ==================== VIEW SWITCHING ====================
  function switchView(viewName) {
    currentView = viewName;
    navLinks.forEach((b) => b.classList.toggle('active', b.dataset.view === viewName));
    Object.keys(views).forEach((k) => {
      views[k].hidden = k !== viewName;
    });
    if (viewName === 'store') eyeRenderer.resize();
    if (viewName === 'feed') renderFeed();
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
              <button type="button" class="card-fav-btn ${fav ? 'favorited' : ''}" data-fav-id="${escapeHtml(proj.id)}" title="${fav ? t('savedBtn') : t('saveBtn')}">
                ${fav ? '♥' : '♡'}
              </button>
              <img src="${escapeHtml(cover)}" alt="${escapeHtml(proj.title)}" loading="lazy" />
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
      featuredCard.innerHTML = `<div class="empty-state">${escapeHtml(t('feedEmpty'))}</div>`;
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
    if (video) mediaItems.push({ type: 'video', url: video, label: 'VIDEO' });
    mediaItems.push({ type: 'image', url: cover, label: 'COVER' });
    gallery.forEach((g) => mediaItems.push({ type: 'image', url: g, label: 'GALLERY' }));

    const tiles = mediaItems.slice(0, 4);
    const firstMedia = tiles[0];
    const filesCount = proj.files ? proj.files.length : 0;
    const totalSize = (proj.files || []).reduce((s, f) => s + (f.size || 0), 0);

    featuredCard.innerHTML = `
      <div class="featured-stage" id="featured-stage">
        ${
          firstMedia.type === 'video'
            ? `<video src="${escapeHtml(firstMedia.url)}" controls muted autoplay loop playsinline></video>`
            : `<img src="${escapeHtml(firstMedia.url)}" alt="${escapeHtml(proj.title)}" />`
        }
        <span class="stage-badge">${escapeHtml(firstMedia.label)}</span>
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
                    ? `<video src="${escapeHtml(item.url)}" muted preload="metadata"></video><span class="thumb-play-dot">▶</span>`
                    : `<img src="${escapeHtml(item.url)}" alt="Thumbnail ${idx + 1}" />`
                }
              </div>
            `
            )
            .join('')}
        </div>

        <p class="featured-caption">${escapeHtml(proj.caption)}</p>
        <div class="tag-row">${renderTagsHtml(proj.tags)}</div>

        <div class="featured-footer">
          <span class="meta-pill">${filesCount} ${escapeHtml(filesCount === 1 ? t('fileWord') : t('filesWord'))}${totalSize ? ` · ${formatBytes(totalSize)}` : ''}</span>
          <div class="featured-cta-group">
            <button type="button" class="btn-fav-inline ${fav ? 'favorited' : ''}" id="btn-featured-fav">${fav ? `♥ ${escapeHtml(t('savedBtn'))}` : `♡ ${escapeHtml(t('saveBtn'))}`}</button>
            <button type="button" class="btn-primary" id="btn-featured-open">${escapeHtml(t('viewProject'))}</button>
          </div>
        </div>
      </div>
    `;

    const stageEl = document.getElementById('featured-stage');
    const thumbEls = Array.from(document.querySelectorAll('#featured-thumbs .thumb-tile'));
    thumbEls.forEach((tile) => {
      tile.addEventListener('click', () => {
        const item = tiles[Number(tile.dataset.idx)];
        thumbEls.forEach((tEl) => tEl.classList.remove('active'));
        tile.classList.add('active');
        stageEl.innerHTML =
          item.type === 'video'
            ? `<video src="${escapeHtml(item.url)}" controls muted autoplay loop playsinline></video><span class="stage-badge">${escapeHtml(item.label)}</span>`
            : `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(proj.title)}" /><span class="stage-badge">${escapeHtml(item.label)}</span>`;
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

  // ==================== TIKTOK-STYLE VERTICAL FEED ====================
  function renderFeed() {
    const feedItems = getFilteredProjects();
    if (!feedItems.length) {
      feedContainer.innerHTML = `<div class="empty-state" style="margin:24px;">${escapeHtml(t('feedEmpty'))}</div>`;
      return;
    }

    feedContainer.innerHTML = feedItems
      .map((proj) => {
        const video = getVideoUrl(proj);
        const cover = getCoverUrl(proj);
        const creator = users.find((u) => u.id === proj.ownerId) || {
          id: proj.ownerId,
          displayName: proj.ownerName || 'Creator',
          username: 'creator',
          avatarColor: '#287a94',
        };
        const liked = isLiked(proj.id);
        const likeCnt = getLikeCount(proj.id);
        const commentCnt = getProjectComments(proj.id).length;
        const fav = isFavorite(proj.id);
        const following = isFollowing(creator.id);
        const isSelf = currentUser && creator.id === currentUser.id;

        return `
          <article class="feed-card" data-feed-id="${escapeHtml(proj.id)}">
            <div class="feed-media-wrap">
              ${
                video
                  ? `<video src="${escapeHtml(video)}" loop muted playsinline autoplay class="feed-video"></video>`
                  : `<img src="${escapeHtml(cover)}" alt="${escapeHtml(proj.title)}" class="feed-kenburns" />`
              }
              <div class="feed-gradient-mask"></div>
            </div>

            <div class="feed-info-overlay">
              <div class="feed-creator-line">
                <strong>${escapeHtml(creator.displayName)}</strong>
                <span>@${escapeHtml(creator.username)} · ${getFollowerCount(creator.id)} ${escapeHtml(t('accFollowers'))}</span>
              </div>
              <h3>${escapeHtml(proj.title)} <span class="version-badge">${escapeHtml(proj.version || 'v1.0')}</span></h3>
              <p>${escapeHtml(proj.caption)}</p>
              <div class="tag-row">${renderTagsHtml((proj.tags || []).slice(0, 4))}</div>
            </div>

            <div class="feed-action-rail">
              <div class="feed-avatar-follow">
                <div class="feed-avatar-lg" style="background:${safeHexColor(creator.avatarColor, '#287a94')}">${getUserAvatarHtml(creator)}</div>
                ${
                  isSelf
                    ? ''
                    : `<button type="button" class="feed-follow-pill ${following ? 'following' : ''}" data-feed-follow="${escapeHtml(creator.id)}">${following ? t('feedFollowing') : t('feedFollow')}</button>`
                }
              </div>

              <button type="button" class="feed-rail-btn ${liked ? 'active' : ''}" data-feed-like="${escapeHtml(proj.id)}">
                <div class="feed-rail-circle">♥</div>
                <span>${likeCnt}</span>
              </button>

              <button type="button" class="feed-rail-btn" data-feed-comment="${escapeHtml(proj.id)}">
                <div class="feed-rail-circle">💬</div>
                <span>${commentCnt}</span>
              </button>

              <button type="button" class="feed-rail-btn ${fav ? 'saved' : ''}" data-feed-fav="${escapeHtml(proj.id)}">
                <div class="feed-rail-circle">${fav ? '★' : '☆'}</div>
                <span>${fav ? t('savedBtn') : t('saveBtn')}</span>
              </button>

              <button type="button" class="feed-rail-btn" data-feed-share="${escapeHtml(proj.id)}">
                <div class="feed-rail-circle">↗</div>
                <span>${escapeHtml(t('feedShare'))}</span>
              </button>

              <button type="button" class="feed-rail-btn" data-feed-open="${escapeHtml(proj.id)}">
                <div class="feed-rail-circle">👁</div>
                <span>${escapeHtml(t('feedOpenDetail'))}</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');

    // Tap video to toggle play/pause
    feedContainer.querySelectorAll('.feed-video').forEach((v) => {
      v.addEventListener('click', () => {
        if (v.paused) v.play().catch(() => {});
        else v.pause();
      });
    });

    feedContainer.querySelectorAll('[data-feed-follow]').forEach((b) => {
      b.addEventListener('click', () => toggleFollow(b.dataset.feedFollow));
    });
    feedContainer.querySelectorAll('[data-feed-like]').forEach((b) => {
      b.addEventListener('click', () => toggleLike(b.dataset.feedLike));
    });
    feedContainer.querySelectorAll('[data-feed-fav]').forEach((b) => {
      b.addEventListener('click', () => toggleFavorite(b.dataset.feedFav));
    });
    feedContainer.querySelectorAll('[data-feed-comment]').forEach((b) => {
      b.addEventListener('click', () => openCommentsDrawer(b.dataset.feedComment));
    });
    feedContainer.querySelectorAll('[data-feed-open]').forEach((b) => {
      b.addEventListener('click', () => openDetailModal(b.dataset.feedOpen));
    });
    feedContainer.querySelectorAll('[data-feed-share]').forEach((b) => {
      b.addEventListener('click', async () => {
        const shareUrl = `${location.origin}${location.pathname}#project-${b.dataset.feedShare}`;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(shareUrl);
          }
        } catch (_) {}
        showToast(t('feedShareCopied'));
      });
    });
  }

  function openCommentsDrawer(projectId) {
    activeCommentProjectId = projectId;
    const proj = projects.find((p) => p.id === projectId);
    commentsDrawerTitle.textContent = proj ? `${t('feedCommentsTitle')} · ${proj.title}` : t('feedCommentsTitle');
    renderCommentsList();
    commentsDrawer.hidden = false;
  }

  function renderCommentsList() {
    if (!activeCommentProjectId) return;
    const list = getProjectComments(activeCommentProjectId);
    commentsList.innerHTML = list.length
      ? list
          .map(
            (c) => `
          <div class="comment-item">
            <div class="comment-item-head">
              <strong>${escapeHtml(c.userName)}</strong>
              <span style="display:flex;align-items:center;gap:8px;">
                <small class="meta-pill">${escapeHtml(new Date(c.createdAt).toLocaleTimeString())}</small>
                ${
                  canDeleteComment(c)
                    ? `<button type="button" class="btn-link" style="color:#f87171;" data-del-comment="${escapeHtml(c.id)}">×</button>`
                    : ''
                }
              </span>
            </div>
            <p>${escapeHtml(c.text)}</p>
          </div>
        `
          )
          .join('')
      : `<p class="meta-pill" style="text-align:center;padding:24px;">${escapeHtml(t('feedNoComments'))}</p>`;

    commentsList.querySelectorAll('[data-del-comment]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = comments.find((c) => c.id === btn.dataset.delComment);
        if (!canDeleteComment(target)) {
          showToast(t('errPermissionDenied'));
          return;
        }
        await db.deleteComment(target.id);
        comments = comments.filter((c) => c.id !== target.id);
        renderCommentsList();
        if (currentView === 'feed') renderFeed();
      });
    });
  }

  commentsClose.addEventListener('click', () => {
    commentsDrawer.hidden = true;
    activeCommentProjectId = null;
  });

  commentsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser || !activeCommentProjectId) return;
    const text = commentInput.value.trim();
    if (!text) return;

    const safety = window.AIAssistant.checkSafety(text);
    if (!safety.safe) {
      showToast(safety.reason);
      return;
    }

    const rec = {
      id: `cmt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      projectId: activeCommentProjectId,
      userId: currentUser.id,
      userName: currentUser.displayName,
      userAvatarColor: safeHexColor(currentUser.avatarColor, '#287a94'),
      text,
      createdAt: Date.now(),
    };
    await db.saveComment(rec);
    comments.push(rec);
    commentInput.value = '';
    renderCommentsList();

    const proj = projects.find((p) => p.id === activeCommentProjectId);
    if (proj) await pushNotification(proj.ownerId, 'comment', proj);
    if (currentView === 'feed') renderFeed();
  });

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
    dlSummary.textContent = `${entries.length} file${entries.length === 1 ? '' : 's'}`;

    if (!entries.length) {
      downloadsTbody.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:28px;">${escapeHtml(t('noDownloadsMatch'))}</td></tr>`;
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
            <td><button type="button" class="btn-primary btn-compact" data-dl-row="${rowIdx}">${escapeHtml(t('downloadBtn'))}</button></td>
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
                <div class="file-name">${escapeHtml(h.fileName)} <small style="color:var(--text-muted);">— ${escapeHtml(h.projectTitle)}</small></div>
                <div class="file-size">${formatBytes(h.size)} · ${escapeHtml(h.at)}</div>
              </div>
            </div>
          </div>
        `
          )
          .join('')
      : `<p class="meta-pill">${escapeHtml(t('noDownloadsHistory'))}</p>`;
  }

  dlFilterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      dlFilterTabs.forEach((tEl) => tEl.classList.remove('active'));
      tab.classList.add('active');
      dlFilter = tab.dataset.dlFilter;
      renderDownloads();
    });
  });

  btnDownloadEverything.addEventListener('click', () => {
    getDownloadEntries().forEach((e) => downloadFileItem(e.file, e.proj, e.idx));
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
      favoritesGrid.innerHTML = `<div class="empty-state">${escapeHtml(t('noFavorites'))}</div>`;
      return;
    }
    favoritesGrid.innerHTML = renderProjectCardsHtml(favList);
    bindCardEvents(favoritesGrid);
  }

  // ==================== ACCOUNT PAGE & STANDALONE SETTINGS WINDOW ====================
  function switchAccountTab(tabKey) {
    currentAccTab = tabKey;
    accountTabs.forEach((tEl) => tEl.classList.toggle('active', tEl.dataset.accTab === tabKey));
    Object.keys(accPanels).forEach((k) => {
      accPanels[k].hidden = k !== tabKey;
    });
  }

  accountTabs.forEach((tab) => {
    tab.addEventListener('click', () => switchAccountTab(tab.dataset.accTab));
  });

  function renderAccountHero() {
    if (!currentUser) return;
    const myProjects = projects.filter((p) => p.ownerId === currentUser.id);
    const myFiles = myProjects.reduce((s, p) => s + (p.files ? p.files.length : 0), 0);
    const myFavs = (currentUser.favorites || []).length;
    const followerCnt = getFollowerCount(currentUser.id);
    const followingCnt = getFollowingCount(currentUser.id);

    const badge = currentUser.verified
      ? '<span class="verified-pill" style="font-size:12px;">✓ Verified</span>'
      : '<span class="unverified-pill" style="font-size:12px;">Unverified</span>';

    accountHeroCard.innerHTML = `
      <div class="account-identity">
        <div class="account-avatar-lg" style="background:${safeHexColor(currentUser.avatarColor, '#287a94')}">
          ${getUserAvatarHtml(currentUser)}
        </div>
        <div>
          <h2>${escapeHtml(currentUser.displayName)} <span class="version-badge">@${escapeHtml(currentUser.username)}</span> ${badge}</h2>
          <div class="account-role">${escapeHtml(currentUser.role || 'Creator')} · ${escapeHtml(currentUser.createdAt || '2026')}</div>
          <p class="account-bio">${escapeHtml(currentUser.bio || '')}</p>
        </div>
      </div>
      <div class="account-stats-row">
        <div class="stat-pill"><strong>${followerCnt}</strong><span>${escapeHtml(t('accFollowers'))}</span></div>
        <div class="stat-pill"><strong>${followingCnt}</strong><span>${escapeHtml(t('accFollowing'))}</span></div>
        <div class="stat-pill"><strong>${myProjects.length}</strong><span>${escapeHtml(t('accPastCount'))}</span></div>
        <div class="stat-pill"><strong>${myFavs}</strong><span>${escapeHtml(t('accFavCount'))}</span></div>
        <div class="stat-pill"><strong>${myFiles}</strong><span>${escapeHtml(t('accFilesCount'))}</span></div>
      </div>
    `;
  }

  function renderAccountPastProjects() {
    if (!currentUser) return;
    const myProjects = projects.filter((p) => p.ownerId === currentUser.id);
    if (!myProjects.length) {
      accountProjectsGrid.innerHTML = '<div class="empty-state">You have not published any projects under this account yet.</div>';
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
        const following = isFollowing(u.id);
        return `
          <div class="user-card ${isCurrent ? 'active-user' : ''}">
            <div class="user-card-head">
              <div class="user-avatar-sm" style="width:44px;height:44px;font-size:17px;background:${safeHexColor(u.avatarColor, '#287a94')}">${getUserAvatarHtml(u)}</div>
              <div>
                <strong style="color:var(--text-main);">${escapeHtml(u.displayName)}</strong>
                <div style="font-size:12px;color:var(--steam-cyan);">@${escapeHtml(u.username)} ${isCurrent ? '· Active' : ''}</div>
              </div>
            </div>
            <p class="card-caption">${escapeHtml(u.role || 'Creator')} — ${escapeHtml(u.bio || '')}</p>
            <div class="meta-pill">${getFollowerCount(u.id)} ${escapeHtml(t('accFollowers'))} · ${getFollowingCount(u.id)} ${escapeHtml(t('accFollowing'))} · ${projCount} ${escapeHtml(t('accPastCount'))}</div>
            <div class="user-card-actions">
              ${
                isCurrent
                  ? `<button type="button" class="btn-secondary" disabled style="opacity:0.65;flex:1;">Current Account</button>`
                  : `<button type="button" class="btn-primary" style="flex:1;" data-follow-uid="${escapeHtml(u.id)}">${following ? t('feedFollowing') : t('feedFollow')}</button>`
              }
              ${
                !IS_PRODUCTION && !isCurrent
                  ? `<button type="button" class="btn-secondary" data-use-uid="${escapeHtml(u.id)}">Switch</button>`
                  : ''
              }
            </div>
          </div>
        `;
      })
      .join('');

    usersGrid.querySelectorAll('[data-follow-uid]').forEach((btn) => {
      btn.addEventListener('click', () => toggleFollow(btn.dataset.followUid));
    });

    if (!IS_PRODUCTION) {
      usersGrid.querySelectorAll('[data-use-uid]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const target = users.find((x) => x.id === btn.dataset.useUid);
          if (target) setActiveUser(target, 'account', false);
        });
      });
    }
  }

  function renderAccountPage() {
    renderAccountHero();
    renderAccountPastProjects();
    renderUsersGrid();
  }

  btnAccNewProject.addEventListener('click', () => openPublishModal(null));
  btnAccAddUser.addEventListener('click', () => showAuthOverlay('register'));
  btnAccOpenSettings.addEventListener('click', () => openSettingsModal('profile'));

  // Standalone Settings Modal
  function switchSettingsTab(tabKey) {
    currentSettingsTab = tabKey;
    settingsNavBtns.forEach((b) => b.classList.toggle('active', b.dataset.setTab === tabKey));
    settingsPanels.forEach((p) => {
      p.hidden = p.dataset.setPanel !== tabKey;
    });
  }

  settingsNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => switchSettingsTab(btn.dataset.setTab));
  });

  function openSettingsModal(tabKey = 'profile') {
    populateSettingsForms();
    switchSettingsTab(tabKey);
    settingsModal.hidden = false;
  }

  settingsClose.addEventListener('click', () => (settingsModal.hidden = true));
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.hidden = true;
  });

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
        <button type="button" class="btn-primary btn-compact" id="sec-resend-verify">${escapeHtml(t('sendCode'))}</button>
      `;
    }

    document.getElementById('sec-resend-verify').addEventListener('click', async () => {
      const res = await dispatchVerificationCode(currentUser.email);
      secVerifyBox.innerHTML = `
        <div style="width:100%;display:flex;flex-direction:column;gap:8px;">
          <div style="font-size:12px;">${escapeHtml(res.text)}</div>
          ${
            res.sent
              ? `<div class="inline-action-input">
                   <input type="text" id="sec-inline-code" maxlength="6" placeholder="6-digit code" style="background:var(--input-bg);border:1px solid var(--steam-border);color:var(--text-main);padding:6px 9px;border-radius:6px;" />
                   <button type="button" class="btn-primary btn-compact" id="sec-confirm-code-btn">Confirm</button>
                 </div>`
              : ''
          }
        </div>
      `;
      const confirmBtn = document.getElementById('sec-confirm-code-btn');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', async () => {
          const entered = document.getElementById('sec-inline-code').value.trim();
          if (pendingVerification && Date.now() <= pendingVerification.expiresAt && entered === pendingVerification.code) {
            currentUser.verified = true;
            pendingVerification = null;
            await db.saveUser(currentUser);
            renderSecurityVerifyBox();
            renderAccountHero();
          } else {
            secSaveMsg.style.color = '#f87171';
            secSaveMsg.textContent = t('errVerifyWrong');
          }
        });
      }
    });
  }

  function populateSettingsForms() {
    if (!currentUser) return;
    setDisplayName.value = currentUser.displayName || '';
    setUsername.value = currentUser.username || '';
    setEmail.value = currentUser.email || '';
    setRole.value = currentUser.role || '';
    setBio.value = currentUser.bio || '';
    setSelectedColor = safeHexColor(currentUser.avatarColor, '#287a94');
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
    setMusicMuted.checked = music.muted;
    const vol = typeof s.musicVolume === 'number' ? s.musicVolume : 0.48;
    setMusicVolume.value = String(vol);
    setVolLabel.textContent = `${Math.round(vol * 100)}%`;
    setAudioStatus.textContent = music.trackName;

    setLanguageSelect.value = s.language || getLanguage();

    setOllamaEnabled.checked = Boolean(s.ollamaEnabled);
    setOllamaUrl.value = s.ollamaUrl || 'http://localhost:11434';
    if (s.ollamaModel) {
      const exists = Array.from(setOllamaModel.options).some((o) => o.value === s.ollamaModel);
      if (!exists) {
        const opt = document.createElement('option');
        opt.value = s.ollamaModel;
        opt.textContent = s.ollamaModel;
        setOllamaModel.appendChild(opt);
      }
      setOllamaModel.value = s.ollamaModel;
    }

    renderSecurityVerifyBox();
  }

  setSwatches.forEach((sw) => {
    sw.addEventListener('click', () => {
      setSwatches.forEach((s) => s.classList.remove('active'));
      sw.classList.add('active');
      setSelectedColor = safeHexColor(sw.dataset.color, '#287a94');
    });
  });

  setAvatarFile.addEventListener('change', () => {
    const f = setAvatarFile.files && setAvatarFile.files[0];
    if (!f) return;
    if (!f.type.startsWith('image/') || f.size > MAX_IMAGE_BYTES) {
      setAvatarStatus.textContent = t('errInvalidFileType');
      setAvatarFile.value = '';
      return;
    }
    setAvatarStatus.textContent = `Selected: ${f.name}`;
  });

  setMusicVolume.addEventListener('input', () => {
    const vol = parseFloat(setMusicVolume.value);
    setVolLabel.textContent = `${Math.round(vol * 100)}%`;
    music.setVolume(vol);
  });

  setMusicMuted.addEventListener('change', () => {
    music.setMuted(setMusicMuted.checked);
  });

  setAudioUpload.addEventListener('change', (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    if (!f.type.startsWith('audio/') || f.size > MAX_FILE_BYTES) {
      setAudioStatus.textContent = t('errInvalidFileType');
      return;
    }
    music.loadCustomTrack(f);
    setAudioStatus.textContent = f.name;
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
    if (nextEmail !== currentUser.email) currentUser.verified = false;
    currentUser.displayName = setDisplayName.value.trim();
    currentUser.username = setUsername.value.trim().toLowerCase();
    currentUser.email = nextEmail;
    currentUser.role = setRole.value.trim();
    currentUser.bio = setBio.value.trim();
    currentUser.avatarColor = safeHexColor(setSelectedColor, '#287a94');
    if (setAvatarFile.files[0]) {
      currentUser.avatarBlob = setAvatarFile.files[0];
      objectUrlCache.delete(`user:${currentUser.id}:avatar`);
    }
    await db.saveUser(currentUser);
    profileSaveMsg.textContent = t('toastSaved');
    setTimeout(() => (profileSaveMsg.textContent = ''), 2500);
    refreshAll();
  });

  settingsAppearanceForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    currentUser.settings = currentUser.settings || {};
    const keepCustom = setSiteTheme.value === 'custom-ai' && currentUser.settings.customTheme;
    currentUser.settings.siteTheme = keepCustom ? 'custom-ai' : setSiteTheme.value;
    currentUser.settings.customTheme = keepCustom ? currentUser.settings.customTheme : null;
    currentUser.settings.eyeTheme = setEyeTheme.value;
    currentUser.settings.gazeEnabled = setGazeEnabled.checked;
    currentUser.settings.playIntro = setPlayIntro.checked;
    await db.saveUser(currentUser);
    applyUserPreferences(currentUser);
    appearanceSaveMsg.textContent = t('toastSaved');
    setTimeout(() => (appearanceSaveMsg.textContent = ''), 2500);
  });

  settingsAudioForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    currentUser.settings = currentUser.settings || {};
    currentUser.settings.musicAutoplay = setMusicAutoplay.checked;
    currentUser.settings.musicVolume = parseFloat(setMusicVolume.value);
    await db.saveUser(currentUser);
    music.setMuted(setMusicMuted.checked);
    audioSaveMsg.textContent = t('toastSaved');
    setTimeout(() => (audioSaveMsg.textContent = ''), 2500);
  });

  btnSettingsAi.addEventListener('click', () => {
    settingsModal.hidden = true;
    openAiModal();
  });

  btnReplayIntro.addEventListener('click', () => {
    const theme = currentUser && currentUser.settings ? currentUser.settings.eyeTheme : 'ocean-gold';
    introSequence.play(theme, () => {});
  });

  settingsSecurityForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const valid = await window.verifyPassword(secCurrentPw.value, currentUser.passwordHash);
    if (!valid) {
      secSaveMsg.style.color = '#f87171';
      secSaveMsg.textContent = t('errInvalidLogin');
      return;
    }
    if (secNewPw.value.length < 6) {
      secSaveMsg.style.color = '#f87171';
      secSaveMsg.textContent = t('errPasswordShort');
      return;
    }
    if (secNewPw.value !== secConfirmPw.value) {
      secSaveMsg.style.color = '#f87171';
      secSaveMsg.textContent = t('errPasswordMismatch');
      return;
    }
    currentUser.passwordHash = await window.hashPassword(secNewPw.value);
    await db.saveUser(currentUser);
    settingsSecurityForm.reset();
    secSaveMsg.style.color = '#34d399';
    secSaveMsg.textContent = t('toastSaved');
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
      secSaveMsg.style.color = '#f87171';
      secSaveMsg.textContent = 'Cannot delete the only remaining user account.';
      return;
    }
    const delId = currentUser.id;
    await db.deleteUser(delId);
    users = users.filter((u) => u.id !== delId);
    safeStorageRemove(SESSION_KEY);
    currentUser = null;
    settingsModal.hidden = true;
    showAuthOverlay('login');
  });

  // Ollama Settings Handlers
  btnFetchOllama.addEventListener('click', async () => {
    const url = setOllamaUrl.value.trim() || 'http://localhost:11434';
    ollamaStatusMsg.textContent = 'Connecting to Ollama...';
    try {
      const models = await window.AIAssistant.fetchOllamaModels(url);
      setOllamaModel.innerHTML = '<option value="">Built-in Assistant</option>';
      models.forEach((name) => {
        const opt = document.createElement('option');
        opt.value = name;
        opt.textContent = name;
        setOllamaModel.appendChild(opt);
      });
      if (models.length) setOllamaModel.value = models[0];
      ollamaStatusMsg.textContent = models.length
        ? `Connected! Found ${models.length} model(s): ${models.join(', ')}`
        : 'Connected to Ollama, but no models are installed yet (run: ollama pull llama3.2).';
    } catch (err) {
      ollamaStatusMsg.textContent = err.message;
    }
  });

  settingsAiForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    const url = setOllamaUrl.value.trim() || 'http://localhost:11434';
    if (!window.AIAssistant.isSafeHttpUrl(url)) {
      ollamaStatusMsg.textContent = 'Invalid Ollama URL. Must start with http:// or https://';
      return;
    }
    currentUser.settings = currentUser.settings || {};
    currentUser.settings.ollamaEnabled = setOllamaEnabled.checked;
    currentUser.settings.ollamaUrl = url;
    currentUser.settings.ollamaModel = setOllamaModel.value;
    await db.saveUser(currentUser);
    updateAiEngineBadge();
    aiSettingsMsg.textContent = t('toastSaved');
    setTimeout(() => (aiSettingsMsg.textContent = ''), 2500);
  });

  // ==================== AI CHAT & SAFE COMMAND ENGINE ====================
  const AI_PRESET_THEMES = new Set(['steam-slate', 'obsidian-emerald', 'midnight-crimson', 'amber-studio', 'nordic-daylight']);
  const AI_EYE_PALETTES = new Set(['ocean-gold', 'emerald-hazel', 'arctic-sapphire', 'amber-crimson']);
  const AI_LANGS = new Set(['ar', 'en']);
  const AI_VIEWS = new Set(['store', 'feed', 'downloads', 'favorites', 'account']);
  const AI_MODALS = new Set(['settings', 'publish', 'feedback', 'notifications']);
  const AI_CATEGORIES = new Set(['All', 'Desktop Apps', '3D & Shaders', 'Web & Media', 'Tools & CLI']);
  const AI_SORTS = new Set(['newest', 'files', 'title']);
  const STRICT_HEX_RE = /^#[0-9a-fA-F]{6}$/;

  function buildPublicAiContext() {
    const userSettings = currentUser && currentUser.settings ? currentUser.settings : {};
    return {
      site: {
        name: 'IRISVAULT',
        pages: ['store', 'feed', 'downloads', 'favorites', 'account'],
        features: [
          'Store showcase with featured carousel, category filters, and project detail views',
          'TikTok-style vertical Feed with video playback, follow, likes, comments, favorites, and share',
          'Downloads Center with project file downloads',
          'Favorites saved list',
          'Personal Account page with past projects and creator follower counts',
          'Standalone Settings modal (Profile, Appearance & Eye, Audio, Security, Language AR/EN, AI / Ollama)',
          'Upload Project modal (cover image, demo video, gallery, files, bio)',
          'Feedback modal and Notifications bell',
        ],
        availableThemes: Array.from(AI_PRESET_THEMES),
        availableEyePalettes: Array.from(AI_EYE_PALETTES),
        availableCategories: Array.from(AI_CATEGORIES),
      },
      projects: projects.slice(0, 30).map((p) => {
        const owner = users.find((u) => u.id === p.ownerId);
        return {
          title: p.title,
          category: p.category,
          version: p.version || 'v1.0',
          tags: Array.isArray(p.tags) ? p.tags.slice(0, 6) : [],
          caption: p.caption,
          creatorDisplayName: owner ? owner.displayName : (p.ownerName || 'Creator'),
          creatorUsername: owner ? owner.username : 'creator',
          fileCount: Array.isArray(p.files) ? p.files.length : 0,
        };
      }),
      currentUser: {
        displayName: currentUser ? currentUser.displayName : 'Guest',
        language: getLanguage(),
        siteTheme: userSettings.customTheme ? 'custom-ai' : (userSettings.siteTheme || 'steam-slate'),
        eyeTheme: userSettings.eyeTheme || 'ocean-gold',
        musicMuted: Boolean(music.muted),
        activeView: currentView,
      },
    };
  }

  function validateCustomThemeObj(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    const keys = ['bg', 'header', 'deep', 'card', 'cardHover', 'accent', 'textMain', 'textBody'];
    const out = {};
    for (const k of keys) {
      if (typeof raw[k] !== 'string' || !STRICT_HEX_RE.test(raw[k].trim())) return null;
      out[k] = safeHexColor(raw[k].trim(), '#101824');
    }
    out.isLight = Boolean(raw.isLight);
    return out;
  }

  async function executeSafeAiActions(actions) {
    if (!Array.isArray(actions)) return [];
    const chips = [];

    for (const act of actions.slice(0, 8)) {
      if (!act || typeof act !== 'object' || typeof act.type !== 'string') continue;

      if (act.type === 'set_theme') {
        if (typeof act.preset === 'string' && AI_PRESET_THEMES.has(act.preset)) {
          applySiteTheme(act.preset, null);
          if (currentUser) {
            currentUser.settings = currentUser.settings || {};
            currentUser.settings.siteTheme = act.preset;
            currentUser.settings.customTheme = null;
            await db.saveUser(currentUser);
            if (!settingsModal.hidden) populateSettingsForms();
          }
          chips.push(`✓ Theme: ${act.preset}`);
        } else if (act.custom) {
          const validTokens = validateCustomThemeObj(act.custom);
          if (validTokens) {
            applySiteTheme('custom-ai', validTokens);
            if (currentUser) {
              currentUser.settings = currentUser.settings || {};
              currentUser.settings.siteTheme = 'custom-ai';
              currentUser.settings.customTheme = validTokens;
              await db.saveUser(currentUser);
              if (!settingsModal.hidden) populateSettingsForms();
            }
            chips.push('✓ Custom Theme applied');
          }
        }
      } else if (act.type === 'set_eye_theme') {
        if (typeof act.palette === 'string' && AI_EYE_PALETTES.has(act.palette)) {
          eyeRenderer.setTheme(act.palette);
          if (currentUser) {
            currentUser.settings = currentUser.settings || {};
            currentUser.settings.eyeTheme = act.palette;
            await db.saveUser(currentUser);
            if (!settingsModal.hidden) populateSettingsForms();
          }
          chips.push(`✓ Eye: ${act.palette}`);
        }
      } else if (act.type === 'set_language') {
        if (typeof act.lang === 'string' && AI_LANGS.has(act.lang)) {
          await applyAppLanguage(act.lang, true);
          chips.push(`✓ Language: ${act.lang === 'ar' ? 'العربية' : 'English'}`);
        }
      } else if (act.type === 'navigate') {
        if (typeof act.view === 'string' && AI_VIEWS.has(act.view)) {
          switchView(act.view);
          chips.push(`✓ Page: ${act.view}`);
        }
      } else if (act.type === 'open_modal') {
        if (typeof act.modal === 'string' && AI_MODALS.has(act.modal)) {
          aiModal.hidden = true;
          if (act.modal === 'settings') openSettingsModal('profile');
          else if (act.modal === 'publish') openPublishModal(null);
          else if (act.modal === 'feedback') {
            fbAiResult.hidden = true;
            feedbackForm.reset();
            feedbackModal.hidden = false;
          } else if (act.modal === 'notifications') {
            notifDropdown.hidden = false;
          }
          chips.push(`✓ Opened: ${act.modal}`);
        }
      } else if (act.type === 'filter_projects') {
        let changed = false;
        if (typeof act.category === 'string' && AI_CATEGORIES.has(act.category)) {
          activeCategory = act.category;
          categoryTabs.forEach((tEl) => tEl.classList.toggle('active', tEl.dataset.cat === activeCategory));
          changed = true;
        }
        if (typeof act.query === 'string') {
          searchQuery = act.query.slice(0, 80);
          searchInput.value = searchQuery;
          changed = true;
        }
        if (typeof act.sort === 'string' && AI_SORTS.has(act.sort)) {
          sortMode = act.sort;
          sortSelect.value = sortMode;
          changed = true;
        }
        if (changed) {
          switchView('store');
          renderGrid();
          chips.push(`✓ Filtered: ${activeCategory}`);
        }
      } else if (act.type === 'toggle_music') {
        if (typeof act.muted === 'boolean') {
          music.setMuted(act.muted);
          chips.push(act.muted ? '✓ Music: Muted' : '✓ Music: On');
        }
        if (typeof act.volume === 'number' && Number.isFinite(act.volume)) {
          const v = Math.max(0, Math.min(1, act.volume));
          music.setVolume(v);
          if (currentUser) {
            currentUser.settings = currentUser.settings || {};
            currentUser.settings.musicVolume = v;
            await db.saveUser(currentUser);
          }
          chips.push(`✓ Volume: ${Math.round(v * 100)}%`);
        }
      } else if (act.type === 'toggle_gaze') {
        if (typeof act.enabled === 'boolean') {
          eyeRenderer.setGazeEnabled(act.enabled);
          if (currentUser) {
            currentUser.settings = currentUser.settings || {};
            currentUser.settings.gazeEnabled = act.enabled;
            await db.saveUser(currentUser);
            if (!settingsModal.hidden) populateSettingsForms();
          }
          chips.push(`✓ Eye Gaze: ${act.enabled ? 'On' : 'Off'}`);
        }
      } else if (act.type === 'reset_appearance') {
        applySiteTheme('steam-slate', null);
        eyeRenderer.setTheme('ocean-gold');
        if (currentUser) {
          currentUser.settings = currentUser.settings || {};
          currentUser.settings.siteTheme = 'steam-slate';
          currentUser.settings.customTheme = null;
          currentUser.settings.eyeTheme = 'ocean-gold';
          await db.saveUser(currentUser);
          if (!settingsModal.hidden) populateSettingsForms();
        }
        chips.push('✓ Appearance reset');
      }
    }

    return chips;
  }

  function updateAiEngineBadge() {
    const s = currentUser && currentUser.settings ? currentUser.settings : {};
    if (s.ollamaEnabled && s.ollamaModel) {
      aiEngineBadge.textContent = `Ollama · ${s.ollamaModel}`;
    } else {
      aiEngineBadge.textContent = 'Built-in Assistant';
    }
  }

  function renderChatMessages() {
    aiChatMessages.textContent = '';

    if (!chatMessages.length) {
      const greeting =
        getLanguage() === 'ar'
          ? 'مرحباً! اسألني عن أي شيء في IRISVAULT، أو اطلب تغيير السمة أو اللغة أو فتح أي صفحة، أو ارفع فيديو/صورة مرجعية.'
          : 'Hello! Ask me anything about IRISVAULT, request safe actions (themes, eye palette, AR/EN language, navigation, filters, music), upload a reference video/image, or connect local Ollama in Settings.';
      const emptyBubble = document.createElement('div');
      emptyBubble.className = 'chat-bubble assistant';
      emptyBubble.textContent = greeting;
      aiChatMessages.appendChild(emptyBubble);
      return;
    }

    chatMessages.forEach((m) => {
      const bubble = document.createElement('div');
      bubble.className = `chat-bubble ${m.role === 'user' ? 'user' : 'assistant'}${m.isError ? ' error' : ''}`;

      const textNode = document.createElement('div');
      textNode.textContent = String(m.text || '');
      bubble.appendChild(textNode);

      if (Array.isArray(m.swatches) && m.swatches.length) {
        const swWrap = document.createElement('div');
        swWrap.className = 'ai-swatches';
        m.swatches.forEach((hex) => {
          const chip = document.createElement('span');
          chip.className = 'ai-swatch-chip';
          chip.style.background = safeHexColor(hex, '#2563eb');
          swWrap.appendChild(chip);
        });
        bubble.appendChild(swWrap);
      }

      if (Array.isArray(m.actionChips) && m.actionChips.length) {
        const actWrap = document.createElement('div');
        actWrap.className = 'ai-action-chips';
        m.actionChips.forEach((label) => {
          const badge = document.createElement('span');
          badge.className = 'ai-action-chip';
          badge.textContent = String(label);
          actWrap.appendChild(badge);
        });
        bubble.appendChild(actWrap);
      }

      aiChatMessages.appendChild(bubble);
    });

    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
  }

  async function saveChatState() {
    if (!currentUser) return;
    await db.saveChatHistory(currentUser.id, chatMessages.slice(-40));
  }

  async function applyAiStyleObject(styleObj) {
    applySiteTheme('custom-ai', styleObj.tokens);
    eyeRenderer.setTheme(styleObj.eyeTheme);
    if (currentUser) {
      currentUser.settings = currentUser.settings || {};
      currentUser.settings.siteTheme = 'custom-ai';
      currentUser.settings.customTheme = styleObj.tokens;
      currentUser.settings.eyeTheme = styleObj.eyeTheme;
      await db.saveUser(currentUser);
      if (!settingsModal.hidden) populateSettingsForms();
    }
  }

  async function handleChatSubmit(promptText) {
    const prompt = String(promptText || '').trim();
    if (!prompt) return;

    chatMessages.push({ role: 'user', text: prompt, ts: Date.now() });
    renderChatMessages();

    // Strict safety boundary before local or Ollama execution
    const safety = window.AIAssistant.checkSafety(prompt);
    if (!safety.safe) {
      chatMessages.push({ role: 'assistant', text: safety.reason, isError: true, ts: Date.now() });
      renderChatMessages();
      await saveChatState();
      return;
    }

    const publicContext = buildPublicAiContext();
    const s = currentUser && currentUser.settings ? currentUser.settings : {};

    if (s.ollamaEnabled && s.ollamaModel) {
      const replyObj = { role: 'assistant', text: '...', actionChips: [], ts: Date.now() };
      chatMessages.push(replyObj);
      renderChatMessages();

      try {
        const envelope = await window.AIAssistant.chatWithOllama(
          s.ollamaUrl || 'http://localhost:11434',
          s.ollamaModel,
          chatMessages.slice(0, -1),
          publicContext,
          (partialRaw) => {
            const preview = window.AIAssistant.extractJsonEnvelope(partialRaw);
            replyObj.text = preview.reply || '...';
            renderChatMessages();
          }
        );
        const executedChips = await executeSafeAiActions(envelope.actions);
        replyObj.text = envelope.reply || 'Done.';
        replyObj.actionChips = executedChips;
        renderChatMessages();
        await saveChatState();
        return;
      } catch (err) {
        const local = window.AIAssistant.buildLocalChatReply(prompt, publicContext);
        const executedChips = await executeSafeAiActions(local.actions);
        replyObj.text = `${err.message}\n\nFallback Assistant: ${local.reply}`;
        replyObj.actionChips = executedChips;
        renderChatMessages();
        await saveChatState();
        return;
      }
    }

    // Built-in local assistant + safe action engine
    const local = window.AIAssistant.buildLocalChatReply(prompt, publicContext);
    const executedChips = await executeSafeAiActions(local.actions);
    chatMessages.push({
      role: 'assistant',
      text: local.reply,
      actionChips: executedChips,
      ts: Date.now(),
    });
    renderChatMessages();
    await saveChatState();
  }

  function openAiModal() {
    updateAiEngineBadge();
    renderChatMessages();
    aiModal.hidden = false;
    setTimeout(() => aiChatInput.focus(), 50);
  }

  btnOpenAi.addEventListener('click', openAiModal);
  aiClose.addEventListener('click', () => (aiModal.hidden = true));
  aiOpenSettings.addEventListener('click', () => {
    aiModal.hidden = true;
    openSettingsModal('ai');
  });

  aiQuickChips.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => handleChatSubmit(chip.dataset.prompt));
  });

  aiChatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const val = aiChatInput.value.trim();
    if (!val) return;
    aiChatInput.value = '';
    await handleChatSubmit(val);
  });

  aiMediaInput.addEventListener('change', async () => {
    const file = aiMediaInput.files && aiMediaInput.files[0];
    if (!file) return;
    chatMessages.push({ role: 'user', text: `Reference media uploaded: ${file.name}`, ts: Date.now() });
    renderChatMessages();
    try {
      const styleObj = await window.AIAssistant.extractStyleFromMediaFile(file);
      await applyAiStyleObject(styleObj);
      chatMessages.push({
        role: 'assistant',
        text: `Extracted realistic palette from "${file.name}" and applied it safely with matching Eye colors.`,
        swatches: styleObj.swatches,
        ts: Date.now(),
      });
    } catch (err) {
      chatMessages.push({ role: 'assistant', text: err.message || 'Unable to process media file.', isError: true, ts: Date.now() });
    }
    aiMediaInput.value = '';
    renderChatMessages();
    await saveChatState();
  });

  aiClearChat.addEventListener('click', async () => {
    chatMessages = [];
    renderChatMessages();
    await saveChatState();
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
    }
    chatMessages.push({
      role: 'assistant',
      text: 'Reset to default Oculus Slate & Ocean Gold Eye theme.',
      swatches: ['#0e141c', '#101824', '#15202e', '#58b9f5'],
      ts: Date.now(),
    });
    renderChatMessages();
    await saveChatState();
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
      fbAiResult.style.color = '#f87171';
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
    fbAiResult.style.color = '#34d399';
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
    eyeClickTimer = setTimeout(() => { eyeClickCount = 0; }, 2200);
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
      settingsModal.hidden = true;
      aiModal.hidden = true;
      feedbackModal.hidden = true;
      installModal.hidden = true;
      adminGateModal.hidden = true;
      adminModal.hidden = true;
      commentsDrawer.hidden = true;
    }
  });

  async function openAdminGate() {
    adminConfig = await db.getAdminConfig();
    adminGateError.hidden = true;
    adminGateForm.reset();
    const firstTime = !adminConfig.adminPassHash;
    adminPassConfirmWrap.hidden = !firstTime;
    adminPassConfirm.required = firstTime;
    adminGateDesc.textContent = firstTime ? t('adminGateSetupDesc') : t('adminGateDesc');
    adminGateSubmit.textContent = firstTime ? t('adminCreatePassBtn') : t('adminAuthenticateBtn');
    adminGateModal.hidden = false;
    setTimeout(() => adminPassInput.focus(), 50);
  }

  adminGateClose.addEventListener('click', () => (adminGateModal.hidden = true));
  adminGateCancel.addEventListener('click', () => (adminGateModal.hidden = true));

  adminGateForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    adminGateError.hidden = true;
    const cfg = adminConfig || (await db.getAdminConfig());
    const pw = adminPassInput.value;

    if (!cfg.adminPassHash) {
      if (pw.length < 6) {
        adminGateError.textContent = t('errPasswordShort');
        adminGateError.hidden = false;
        return;
      }
      if (pw !== adminPassConfirm.value) {
        adminGateError.textContent = t('errPasswordMismatch');
        adminGateError.hidden = false;
        return;
      }
      cfg.adminPassHash = await window.hashPassword(pw);
      adminConfig = await db.saveAdminConfig(cfg);
      isAdminSession = true;
      adminGateModal.hidden = true;
      await openAdminPortal();
      return;
    }

    const ok = await window.verifyPassword(pw, cfg.adminPassHash);
    if (!ok) {
      adminGateError.textContent = 'Invalid developer passphrase.';
      adminGateError.hidden = false;
      return;
    }
    isAdminSession = true;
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
      adminTabs.forEach((tEl) => tEl.classList.remove('active'));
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
      admDeliveryMode.value = adminConfig.deliveryMode || 'unconfigured';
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
    if (admNewPass.value.trim().length >= 6) {
      cfg.adminPassHash = await window.hashPassword(admNewPass.value.trim());
      admNewPass.value = '';
    }
    adminConfig = await db.saveAdminConfig(cfg);
    admConfigMsg.textContent = 'Developer config saved!';
    setTimeout(() => (admConfigMsg.textContent = ''), 2500);
  });

  // ==================== PROJECT DETAIL MODAL (STRICT OWNERSHIP CHECKS) ====================
  function openDetailModal(projectId) {
    const proj = projects.find((p) => p.id === projectId);
    if (!proj) return;

    const cover = getCoverUrl(proj);
    const video = getVideoUrl(proj);
    const gallery = getGalleryUrls(proj);
    const fav = isFavorite(proj.id);
    const editable = canEditProject(proj);

    const mediaItems = [];
    if (video) mediaItems.push({ type: 'video', url: video });
    mediaItems.push({ type: 'image', url: cover });
    gallery.forEach((u) => mediaItems.push({ type: 'image', url: u }));

    const first = mediaItems[0];
    const files = proj.files || [];
    const totalBytes = files.reduce((sum, f) => sum + (f.size || 0), 0);

    detailContent.innerHTML = `
      <div class="detail-breadcrumb">${escapeHtml(proj.category)} &rsaquo; ${escapeHtml(proj.title)}</div>
      <div class="detail-header">
        <h2 id="detail-title">${escapeHtml(proj.title)}</h2>
      </div>

      <div class="detail-layout">
        <div class="detail-main">
          <div class="detail-media-stage" id="detail-stage">
            ${
              first.type === 'video'
                ? `<video src="${escapeHtml(first.url)}" controls autoplay loop playsinline></video>`
                : `<img src="${escapeHtml(first.url)}" alt="${escapeHtml(proj.title)}" />`
            }
          </div>

          <div class="detail-strip" id="detail-strip">
            ${mediaItems
              .map(
                (m, idx) => `
                <div class="strip-item ${idx === 0 ? 'active' : ''}" data-idx="${idx}">
                  ${
                    m.type === 'video'
                      ? `<video src="${escapeHtml(m.url)}" muted preload="metadata"></video><span class="thumb-play-dot">▶</span>`
                      : `<img src="${escapeHtml(m.url)}" alt="Media ${idx + 1}" />`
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
                          <button type="button" class="btn-secondary btn-download-file" data-file-idx="${i}">${escapeHtml(t('downloadBtn'))}</button>
                        </div>
                      `
                      )
                      .join('')
                  : '<p class="meta-pill">No downloadable files attached yet.</p>'
              }
            </div>
          </div>
        </div>

        <aside class="detail-sidebar">
          <div class="sidebar-cover">
            <img src="${escapeHtml(cover)}" alt="${escapeHtml(proj.title)}" />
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
            <button type="button" class="btn-fav-inline ${fav ? 'favorited' : ''}" id="btn-detail-fav">${fav ? `♥ ${escapeHtml(t('savedBtn'))}` : `♡ ${escapeHtml(t('saveBtn'))}`}</button>
            ${
              files.length
                ? `<button type="button" class="btn-primary" id="btn-download-all">Download All (${files.length})</button>`
                : ''
            }
            ${
              editable
                ? `<div class="sidebar-actions-row">
                     <button type="button" class="btn-secondary" id="btn-edit-project">Edit Project</button>
                     <button type="button" class="btn-danger" id="btn-delete-project">Delete</button>
                   </div>`
                : ''
            }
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
            ? `<video src="${escapeHtml(item.url)}" controls autoplay loop playsinline></video>`
            : `<img src="${escapeHtml(item.url)}" alt="${escapeHtml(proj.title)}" />`;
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
        favBtn.textContent = nextFav ? `♥ ${t('savedBtn')}` : `♡ ${t('saveBtn')}`;
      }
    });

    if (editable) {
      document.getElementById('btn-edit-project').addEventListener('click', () => {
        if (!canEditProject(proj)) {
          showToast(t('errPermissionDenied'));
          return;
        }
        closeDetailModal();
        openPublishModal(proj);
      });

      document.getElementById('btn-delete-project').addEventListener('click', async () => {
        if (!canEditProject(proj)) {
          showToast(t('errPermissionDenied'));
          return;
        }
        await db.deleteProject(proj.id);
        projects = projects.filter((p) => p.id !== proj.id);
        closeDetailModal();
        refreshAll();
      });
    }

    detailModal.hidden = false;
  }

  function closeDetailModal() {
    detailModal.hidden = true;
    const vid = detailContent.querySelector('video');
    if (vid) vid.pause();
  }

  // ==================== PUBLISH / EDIT MODAL (WITH UPLOAD VALIDATION) ====================
  function openPublishModal(existing = null) {
    if (existing && !canEditProject(existing)) {
      showToast(t('errPermissionDenied'));
      return;
    }
    publishForm.reset();
    publishError.hidden = true;
    formId.value = existing ? existing.id : '';
    publishHeading.textContent = existing ? `Edit "${existing.title}"` : t('publishModalTitle');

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
    const f = formCover.files && formCover.files[0];
    if (!f) { coverStatus.textContent = 'Optional'; return; }
    if (!f.type.startsWith('image/') || f.size > MAX_IMAGE_BYTES) {
      coverStatus.textContent = t('errInvalidFileType');
      formCover.value = '';
      return;
    }
    coverStatus.textContent = `Selected: ${f.name} (${formatBytes(f.size)})`;
  });

  formVideo.addEventListener('change', () => {
    const f = formVideo.files && formVideo.files[0];
    if (!f) { videoStatus.textContent = 'No video selected'; return; }
    if (!f.type.startsWith('video/') || f.size > MAX_VIDEO_BYTES) {
      videoStatus.textContent = t('errFileTooLarge');
      formVideo.value = '';
      return;
    }
    videoStatus.textContent = `Selected: ${f.name} (${formatBytes(f.size)})`;
  });

  formGallery.addEventListener('change', () => {
    const list = Array.from(formGallery.files || []);
    const invalid = list.some((f) => !f.type.startsWith('image/') || f.size > MAX_IMAGE_BYTES);
    if (invalid) {
      galleryStatus.textContent = t('errInvalidFileType');
      formGallery.value = '';
      return;
    }
    galleryStatus.textContent = `${list.length} screenshot(s) selected`;
  });

  formFiles.addEventListener('change', () => {
    const list = Array.from(formFiles.files || []);
    const tooBig = list.some((f) => f.size > MAX_FILE_BYTES);
    if (tooBig) {
      filesStatus.textContent = t('errFileTooLarge');
      formFiles.value = '';
      return;
    }
    filesStatus.textContent = `${list.length} file(s) selected`;
  });

  publishForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    publishError.hidden = true;
    const editingId = formId.value;
    const existing = editingId ? projects.find((p) => p.id === editingId) : null;

    if (existing && !canEditProject(existing)) {
      publishError.textContent = t('errPermissionDenied');
      publishError.hidden = false;
      return;
    }

    const newCoverFile = formCover.files[0] || null;
    const newVideoFile = formVideo.files[0] || null;
    const newGalleryFiles = Array.from(formGallery.files || []);
    const rawFiles = Array.from(formFiles.files || []);

    if (
      (newCoverFile && (!newCoverFile.type.startsWith('image/') || newCoverFile.size > MAX_IMAGE_BYTES)) ||
      (newVideoFile && (!newVideoFile.type.startsWith('video/') || newVideoFile.size > MAX_VIDEO_BYTES)) ||
      newGalleryFiles.some((f) => !f.type.startsWith('image/') || f.size > MAX_IMAGE_BYTES) ||
      rawFiles.some((f) => f.size > MAX_FILE_BYTES)
    ) {
      publishError.textContent = t('errFileTooLarge');
      publishError.hidden = false;
      return;
    }

    const title = formTitle.value.trim();
    const version = formVersion.value.trim() || 'v1.0.0';
    const category = formCategory.value;
    const tags = formTags.value.split(',').map((s) => s.trim()).filter(Boolean);
    const caption = formCaption.value.trim();
    const bio = formBio.value.trim();
    const featured = formFeatured.checked;

    const newUploadFiles = rawFiles.map((f) => ({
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
    renderNotifications();
    renderFeatured();
    renderGrid();
    if (currentView === 'feed') renderFeed();
    if (currentView === 'downloads') renderDownloads();
    if (currentView === 'favorites') renderFavorites();
    if (currentView === 'account') renderAccountPage();
  }

  // Filters & Modals
  categoryTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach((tEl) => tEl.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.cat;
      renderGrid();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    if (currentView === 'downloads') renderDownloads();
    else if (currentView === 'feed') renderFeed();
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

  // ==================== BOOT ====================
  async function boot() {
    setLanguage(getLanguage());
    applyTranslationsToDom();

    try {
      const [
        loadedProjects,
        loadedUsers,
        loadedFeedback,
        loadedConfig,
        loadedFollows,
        loadedLikes,
        loadedComments,
        loadedNotifications,
      ] = await Promise.all([
        db.getAllProjects(),
        db.getAllUsers(),
        db.getAllFeedback(),
        db.getAdminConfig(),
        db.getAllFollows(),
        db.getAllLikes(),
        db.getAllComments(),
        db.getAllNotifications(),
      ]);

      projects = loadedProjects;
      users = loadedUsers;
      feedbackList = loadedFeedback;
      adminConfig = loadedConfig;
      follows = loadedFollows;
      likes = loadedLikes;
      comments = loadedComments;
      notifications = loadedNotifications;

      const savedUid = safeStorageGet(SESSION_KEY);
      const matchedUser = savedUid ? users.find((u) => u.id === savedUid) : null;

      if (!matchedUser) {
        refreshAll();
        showAuthOverlay('login');
        return;
      }

      currentUser = matchedUser;
      applyUserPreferences(matchedUser);
      chatMessages = await db.getChatHistory(matchedUser.id);
      renderChatMessages();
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
