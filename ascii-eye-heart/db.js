(() => {
  'use strict';

  const DB_NAME = 'IrisVaultDB';
  const DB_VERSION = 4;
  const STORE_PROJECTS = 'projects';
  const STORE_USERS = 'users';
  const STORE_FEEDBACK = 'feedback';
  const STORE_CONFIG = 'config';
  const STORE_FOLLOWS = 'follows';
  const STORE_LIKES = 'likes';
  const STORE_COMMENTS = 'comments';
  const STORE_NOTIFICATIONS = 'notifications';
  const STORE_CHATS = 'chats';

  function makeCoverSvg(title, subtitle, c1, c2, accent) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <radialGradient id="glow" cx="65%" cy="42%" r="52%">
          <stop offset="0%" stop-color="${accent}" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="800" height="450" fill="url(#bg)"/>
      <rect width="800" height="450" fill="url(#glow)"/>
      <g opacity="0.22" stroke="${accent}" stroke-width="1.5" fill="none">
        <ellipse cx="520" cy="205" rx="185" ry="92"/>
        <circle cx="520" cy="205" r="56"/>
        <circle cx="520" cy="205" r="22" fill="${accent}" fill-opacity="0.4"/>
      </g>
      <rect x="76" y="290" width="96" height="4" rx="2" fill="${accent}"/>
      <text x="76" y="338" fill="#f3f7fb" font-family="Inter,Segoe UI,sans-serif" font-size="36" font-weight="700">${escapeXml(title)}</text>
      <text x="76" y="374" fill="#b9cde0" font-family="Inter,Segoe UI,sans-serif" font-size="18">${escapeXml(subtitle)}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function makeTextFile(name, content, type = 'text/plain') {
    const blob = new Blob([content], { type });
    return { name, size: blob.size, type, blob };
  }

  function bytesToHex(bytes) {
    return Array.from(bytes)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  function hexToBytes(hex) {
    const clean = String(hex || '');
    const out = new Uint8Array(clean.length / 2);
    for (let i = 0; i < out.length; i++) {
      out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }
    return out;
  }

  function constantTimeEqual(a, b) {
    if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) {
      diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
    }
    return diff === 0;
  }

  /**
   * PBKDF2-HMAC-SHA256 with a random 16-byte salt and 150,000 iterations.
   * Requires Web Crypto API (no weak fallback).
   */
  async function hashPassword(password) {
    if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
      throw new Error('Secure Web Crypto API is required for password hashing.');
    }
    const salt = window.crypto.getRandomValues(new Uint8Array(16));
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(String(password || '')),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const derived = await window.crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations: 150000, hash: 'SHA-256' },
      keyMaterial,
      256
    );
    return `pbkdf2$150000$${bytesToHex(salt)}$${bytesToHex(new Uint8Array(derived))}`;
  }

  async function verifyPassword(password, storedHash) {
    if (!window.crypto || !window.crypto.subtle || !window.TextEncoder) {
      throw new Error('Secure Web Crypto API is required for password verification.');
    }
    const parts = String(storedHash || '').split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2') return false;
    const iterations = parseInt(parts[1], 10);
    const saltHex = parts[2];
    const expectedHex = parts[3];
    if (!iterations || !saltHex || !expectedHex) return false;

    const salt = hexToBytes(saltHex);
    const keyMaterial = await window.crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(String(password || '')),
      'PBKDF2',
      false,
      ['deriveBits']
    );
    const derived = await window.crypto.subtle.deriveBits(
      { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' },
      keyMaterial,
      256
    );
    const actualHex = bytesToHex(new Uint8Array(derived));
    return constantTimeEqual(actualHex, expectedHex);
  }

  /**
   * Cryptographically random 6-digit verification code via rejection sampling.
   */
  function generateSecureOtp() {
    if (!window.crypto || !window.crypto.getRandomValues) {
      throw new Error('Secure random generator is unavailable.');
    }
    const range = 900000;
    const limit = Math.floor(0x100000000 / range) * range;
    const buf = new Uint32Array(1);
    let val = 0;
    do {
      window.crypto.getRandomValues(buf);
      val = buf[0];
    } while (val >= limit);
    return String(100000 + (val % range));
  }

  async function generateRandomUnusableSecret() {
    const raw = window.crypto.getRandomValues(new Uint8Array(24));
    return hashPassword(bytesToHex(raw));
  }

  async function getStarterUsers() {
    const [secretA, secretB] = await Promise.all([
      generateRandomUnusableSecret(),
      generateRandomUnusableSecret(),
    ]);
    return [
      {
        id: 'user-younes',
        username: 'younes',
        displayName: 'Younes Dev',
        email: 'younes@irisvault.local',
        role: 'Lead Systems & Graphics Creator',
        bio: 'Building desktop hardware tools, procedural optics shaders, and interactive release vaults.',
        avatarColor: '#287a94',
        avatarBlob: null,
        passwordHash: secretA,
        verified: true,
        favorites: ['proj-oculus-telemetry', 'proj-iris-shader-lab'],
        downloadHistory: [],
        settings: {
          siteTheme: 'steam-slate',
          customTheme: null,
          eyeTheme: 'ocean-gold',
          gazeEnabled: true,
          playIntro: true,
          musicAutoplay: true,
          musicVolume: 0.48,
          language: 'en',
          ollamaEnabled: false,
          ollamaUrl: 'http://localhost:11434',
          ollamaModel: '',
        },
        createdAt: '2026-12-01',
      },
      {
        id: 'user-elena',
        username: 'elena_fx',
        displayName: 'Elena Vance',
        email: 'elena@irisvault.local',
        role: 'Audio & Motion Designer',
        bio: 'Curating sound stems, ambient loops, and LUT packages for creator showcases.',
        avatarColor: '#9b4d82',
        avatarBlob: null,
        passwordHash: secretB,
        verified: true,
        favorites: ['proj-prism-media-pack'],
        downloadHistory: [],
        settings: {
          siteTheme: 'steam-slate',
          customTheme: null,
          eyeTheme: 'emerald-hazel',
          gazeEnabled: true,
          playIntro: true,
          musicAutoplay: true,
          musicVolume: 0.45,
          language: 'en',
          ollamaEnabled: false,
          ollamaUrl: 'http://localhost:11434',
          ollamaModel: '',
        },
        createdAt: '2026-12-10',
      },
    ];
  }

  function getStarterProjects() {
    const now = Date.now();
    return [
      {
        id: 'proj-oculus-telemetry',
        ownerId: 'user-younes',
        ownerName: 'Younes Dev',
        title: 'Oculus System Telemetry',
        version: 'v2.4.1',
        category: 'Desktop Apps',
        featured: true,
        caption: 'Real-time Windows hardware diagnostics, CPU/GPU thermal inspector, and exportable spec sheets.',
        bio:
          'Oculus System Telemetry is a lightweight native desktop utility built to inspect CPU topology, memory timings, storage health, and GPU clocks in real time.\n\n' +
          'Includes automated report exports, dark slate UI themes, and zero-overhead sensor polling designed for workstations and custom rigs.',
        tags: ['Desktop App', 'Hardware', 'Diagnostics', 'Windows'],
        updatedAt: '2026-12-26',
        createdAt: now - 100000,
        coverUrl: makeCoverSvg('Oculus Telemetry', 'Hardware Diagnostics Suite', '#142233', '#0b1118', '#58a6ff'),
        galleryUrls: [
          makeCoverSvg('Thermal Matrix', 'Live Sensor Polling View', '#17283b', '#0d141d', '#3fb950'),
          makeCoverSvg('Spec Sheet Export', 'JSON & Markdown Reports', '#1f2336', '#0e111a', '#d29922'),
        ],
        videoUrl: '',
        videoName: '',
        files: [
          makeTextFile(
            'OculusTelemetry_v2.4_ReleaseNotes.md',
            '# Oculus System Telemetry v2.4.1\n\n- Added multi-core thermal polling\n- Export specs to JSON/CSV\n- Low-CPU background tray mode\n',
            'text/markdown'
          ),
          makeTextFile(
            'telemetry_config.json',
            JSON.stringify({ pollIntervalMs: 500, units: 'celsius', theme: 'iris-slate', sensors: ['cpu', 'gpu', 'nvme', 'ram'] }, null, 2),
            'application/json'
          ),
        ],
      },
      {
        id: 'proj-iris-shader-lab',
        ownerId: 'user-younes',
        ownerName: 'Younes Dev',
        title: 'Iris Shader Studio',
        version: 'v1.8.0',
        category: '3D & Shaders',
        featured: true,
        caption: 'Procedural multi-hue ASCII and GLSL eye-optics shader pipeline with live cursor gaze tracking.',
        bio:
          'Iris Shader Studio explores anatomically grounded procedural rendering: layered stroma fibers, limbal falloff, spherical sclera shading, and real-time window reflections.\n\n' +
          'Download the shader preset bundle or drop your own demonstration video straight into this showcase.',
        tags: ['Shaders', 'GLSL', 'Graphics', 'Interactive'],
        updatedAt: '2026-12-22',
        createdAt: now - 200000,
        coverUrl: makeCoverSvg('Iris Shader Studio', 'Procedural Optics & Raymarching', '#11292e', '#091216', '#3fb950'),
        galleryUrls: [
          makeCoverSvg('Stroma Fiber Pass', 'Radial Multi-Hue Noise', '#1b2d38', '#0c151c', '#66c0f4'),
          makeCoverSvg('Cornea Specular', 'Physically-Based Catchlight', '#242038', '#0e0c18', '#a371f7'),
        ],
        videoUrl: '',
        videoName: '',
        files: [
          makeTextFile(
            'iris_optics.glsl',
            '// Iris Shader Studio Preset\nvec3 sampleIris(vec2 uv, float pupilR, float irisR) {\n  float r = length(uv);\n  float a = atan(uv.y, uv.x);\n  float fiber = 0.5 + 0.5 * sin(a * 32.0 + sin(r * 34.0));\n  vec3 gold = vec3(0.83, 0.59, 0.24);\n  vec3 teal = vec3(0.25, 0.66, 0.68);\n  return mix(gold, teal, smoothstep(pupilR, irisR, r)) * (0.7 + 0.3 * fiber);\n}\n',
            'text/plain'
          ),
        ],
      },
      {
        id: 'proj-prism-media-pack',
        ownerId: 'user-elena',
        ownerName: 'Elena Vance',
        title: 'Prism Audio & Motion Kit',
        version: 'v1.2.0',
        category: 'Web & Media',
        featured: true,
        caption: 'Curated sound design stems, ambient synth presets, and modular motion graphics templates.',
        bio:
          'A cross-project creative pack containing seamless ambient synth loops, UI interaction foley, and color-graded LUT profiles tailored for product trailers and software showcases.\n\n' +
          'Includes lossless metadata presets and integration snippets for Web Audio and video editors.',
        tags: ['Audio', 'Motion', 'Creative Kit', 'Templates'],
        updatedAt: '2026-12-18',
        createdAt: now - 300000,
        coverUrl: makeCoverSvg('Prism Audio & Motion', 'Sound Stems & LUT Profiles', '#2b1b2d', '#110b14', '#db61a2'),
        galleryUrls: [
          makeCoverSvg('Ambient Stems', 'Seamless 16-Bar Loops', '#2a1d28', '#110c11', '#f78166'),
        ],
        videoUrl: '',
        videoName: '',
        files: [
          makeTextFile(
            'prism_lut_manifest.json',
            JSON.stringify({ pack: 'Prism Motion v1.2', profiles: ['Natural Slate', 'Warm Amber', 'Ocean Teal'], sampleRate: 44100 }, null, 2),
            'application/json'
          ),
        ],
      },
      {
        id: 'proj-sentinel-cli',
        ownerId: 'user-younes',
        ownerName: 'Younes Dev',
        title: 'Sentinel Build Packager',
        version: 'v3.0.4',
        category: 'Tools & CLI',
        featured: false,
        caption: 'Zero-dependency bundler that packages source trees, assets, and release checksums in one step.',
        bio:
          'Sentinel Build Packager automates release archiving, SHA-256 manifest generation, and changelog formatting for solo developers.\n\n' +
          'Drop builds, binaries, or documentation archives into your showcase for effortless sharing.',
        tags: ['CLI', 'Automation', 'Build Tool', 'Open Source'],
        updatedAt: '2026-12-12',
        createdAt: now - 400000,
        coverUrl: makeCoverSvg('Sentinel Packager', 'Automated Release Bundler', '#282315', '#12100a', '#d29922'),
        galleryUrls: [],
        videoUrl: '',
        videoName: '',
        files: [
          makeTextFile(
            'sentinel_checksums.sha256',
            'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855  README.md\n9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08  sentinel.exe\n',
            'text/plain'
          ),
        ],
      },
    ];
  }

  class ShowcaseDB {
    constructor() {
      this.db = null;
      this.openPromise = null;
      this.memoryStores = {
        projects: null,
        users: null,
        feedback: [],
        config: null,
        follows: [],
        likes: [],
        comments: [],
        notifications: [],
        chats: {},
      };
    }

    async open() {
      if (this.db) return this.db;
      if (this.openPromise) return this.openPromise;

      this.openPromise = new Promise((resolve) => {
        if (!window.indexedDB) {
          this.memoryStores.projects = getStarterProjects();
          resolve(null);
          return;
        }

        let settled = false;
        const fallbackToMemory = async () => {
          if (settled) return;
          settled = true;
          if (!this.memoryStores.projects) this.memoryStores.projects = getStarterProjects();
          if (!this.memoryStores.users) this.memoryStores.users = await getStarterUsers();
          resolve(null);
        };

        const timer = setTimeout(fallbackToMemory, 1100);

        try {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            [
              STORE_PROJECTS,
              STORE_USERS,
              STORE_FEEDBACK,
              STORE_CONFIG,
              STORE_FOLLOWS,
              STORE_LIKES,
              STORE_COMMENTS,
              STORE_NOTIFICATIONS,
              STORE_CHATS,
            ].forEach((name) => {
              if (!db.objectStoreNames.contains(name)) {
                db.createObjectStore(name, { keyPath: 'id' });
              }
            });
          };
          req.onblocked = () => {
            clearTimeout(timer);
            fallbackToMemory();
          };
          req.onsuccess = (e) => {
            if (settled) {
              try { e.target.result.close(); } catch (_) {}
              return;
            }
            settled = true;
            clearTimeout(timer);
            this.db = e.target.result;
            this.db.onversionchange = () => {
              try { this.db.close(); } catch (_) {}
              this.db = null;
              this.openPromise = null;
            };
            resolve(this.db);
          };
          req.onerror = () => {
            clearTimeout(timer);
            fallbackToMemory();
          };
        } catch (_) {
          clearTimeout(timer);
          fallbackToMemory();
        }
      });

      return this.openPromise;
    }

    async _getAll(storeName) {
      await this.open();
      if (!this.db) return null;
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(storeName, 'readonly');
        const req = tx.objectStore(storeName).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    }

    async _put(storeName, item) {
      await this.open();
      if (!this.db) return null;
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(storeName, 'readwrite');
        const req = tx.objectStore(storeName).put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = () => reject(req.error);
      });
    }

    async _delete(storeName, id) {
      await this.open();
      if (!this.db) return null;
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(storeName, 'readwrite');
        const req = tx.objectStore(storeName).delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }

    async getAllProjects() {
      try {
        const items = await this._getAll(STORE_PROJECTS);
        if (items === null) {
          if (!this.memoryStores.projects) this.memoryStores.projects = getStarterProjects();
          return [...this.memoryStores.projects].sort((a, b) => b.createdAt - a.createdAt);
        }
        if (items.length === 0) {
          const starters = getStarterProjects();
          for (const p of starters) await this.saveProject(p);
          return starters.sort((a, b) => b.createdAt - a.createdAt);
        }
        return items
          .map((p) => (p.ownerId ? p : { ...p, ownerId: 'user-younes', ownerName: 'Younes Dev' }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      } catch (_) {
        if (!this.memoryStores.projects) this.memoryStores.projects = getStarterProjects();
        return [...this.memoryStores.projects].sort((a, b) => b.createdAt - a.createdAt);
      }
    }

    async saveProject(project) {
      const res = await this._put(STORE_PROJECTS, project);
      if (res === null) {
        if (!this.memoryStores.projects) this.memoryStores.projects = getStarterProjects();
        const idx = this.memoryStores.projects.findIndex((p) => p.id === project.id);
        if (idx >= 0) this.memoryStores.projects[idx] = project;
        else this.memoryStores.projects.unshift(project);
      }
      return project;
    }

    async deleteProject(id) {
      const res = await this._delete(STORE_PROJECTS, id);
      if (res === null && this.memoryStores.projects) {
        this.memoryStores.projects = this.memoryStores.projects.filter((p) => p.id !== id);
      }
    }

    async getAllUsers() {
      try {
        const items = await this._getAll(STORE_USERS);
        if (items === null) {
          if (!this.memoryStores.users) this.memoryStores.users = await getStarterUsers();
          return [...this.memoryStores.users];
        }
        if (items.length === 0) {
          const starters = await getStarterUsers();
          for (const u of starters) await this.saveUser(u);
          return starters;
        }
        return items;
      } catch (_) {
        if (!this.memoryStores.users) this.memoryStores.users = await getStarterUsers();
        return [...this.memoryStores.users];
      }
    }

    async saveUser(user) {
      const res = await this._put(STORE_USERS, user);
      if (res === null) {
        if (!this.memoryStores.users) this.memoryStores.users = await getStarterUsers();
        const idx = this.memoryStores.users.findIndex((u) => u.id === user.id);
        if (idx >= 0) this.memoryStores.users[idx] = user;
        else this.memoryStores.users.push(user);
      }
      return user;
    }

    async deleteUser(id) {
      const res = await this._delete(STORE_USERS, id);
      if (res === null && this.memoryStores.users) {
        this.memoryStores.users = this.memoryStores.users.filter((u) => u.id !== id);
      }
    }

    async getAllFeedback() {
      try {
        const items = await this._getAll(STORE_FEEDBACK);
        if (items === null) return [...this.memoryStores.feedback];
        return items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      } catch (_) {
        return [...this.memoryStores.feedback];
      }
    }

    async saveFeedback(item) {
      const res = await this._put(STORE_FEEDBACK, item);
      if (res === null) this.memoryStores.feedback.unshift(item);
      return item;
    }

    // Social Stores: Follows, Likes, Comments, Notifications
    async getAllFollows() {
      try {
        const items = await this._getAll(STORE_FOLLOWS);
        return items === null ? [...this.memoryStores.follows] : items;
      } catch (_) {
        return [...this.memoryStores.follows];
      }
    }

    async saveFollow(followRec) {
      const res = await this._put(STORE_FOLLOWS, followRec);
      if (res === null) this.memoryStores.follows.push(followRec);
      return followRec;
    }

    async deleteFollow(id) {
      const res = await this._delete(STORE_FOLLOWS, id);
      if (res === null) {
        this.memoryStores.follows = this.memoryStores.follows.filter((f) => f.id !== id);
      }
    }

    async getAllLikes() {
      try {
        const items = await this._getAll(STORE_LIKES);
        return items === null ? [...this.memoryStores.likes] : items;
      } catch (_) {
        return [...this.memoryStores.likes];
      }
    }

    async saveLike(likeRec) {
      const res = await this._put(STORE_LIKES, likeRec);
      if (res === null) this.memoryStores.likes.push(likeRec);
      return likeRec;
    }

    async deleteLike(id) {
      const res = await this._delete(STORE_LIKES, id);
      if (res === null) {
        this.memoryStores.likes = this.memoryStores.likes.filter((l) => l.id !== id);
      }
    }

    async getAllComments() {
      try {
        const items = await this._getAll(STORE_COMMENTS);
        const list = items === null ? [...this.memoryStores.comments] : items;
        return list.sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
      } catch (_) {
        return [...this.memoryStores.comments];
      }
    }

    async saveComment(comment) {
      const res = await this._put(STORE_COMMENTS, comment);
      if (res === null) this.memoryStores.comments.push(comment);
      return comment;
    }

    async deleteComment(id) {
      const res = await this._delete(STORE_COMMENTS, id);
      if (res === null) {
        this.memoryStores.comments = this.memoryStores.comments.filter((c) => c.id !== id);
      }
    }

    async getAllNotifications() {
      try {
        const items = await this._getAll(STORE_NOTIFICATIONS);
        const list = items === null ? [...this.memoryStores.notifications] : items;
        return list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      } catch (_) {
        return [...this.memoryStores.notifications];
      }
    }

    async saveNotification(notif) {
      const res = await this._put(STORE_NOTIFICATIONS, notif);
      if (res === null) this.memoryStores.notifications.unshift(notif);
      return notif;
    }

    async getChatHistory(chatId) {
      await this.open();
      if (!this.db) return this.memoryStores.chats[chatId] || [];
      try {
        const rec = await new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_CHATS, 'readonly');
          const req = tx.objectStore(STORE_CHATS).get(chatId);
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
        return rec && Array.isArray(rec.messages) ? rec.messages : [];
      } catch (_) {
        return [];
      }
    }

    async saveChatHistory(chatId, messages) {
      const record = { id: chatId, messages };
      const res = await this._put(STORE_CHATS, record);
      if (res === null) this.memoryStores.chats[chatId] = messages;
    }

    async getAdminConfig() {
      await this.open();
      const defaults = {
        id: 'site-config',
        adminPassHash: null, // Set by developer on first access (no hardcoded password)
        senderEmail: 'developer@irisvault.local',
        deliveryMode: 'unconfigured',
        emailjsServiceId: '',
        emailjsTemplateId: '',
        emailjsPublicKey: '',
        webhookUrl: '',
      };
      if (!this.db) {
        if (!this.memoryStores.config) this.memoryStores.config = defaults;
        return this.memoryStores.config;
      }
      try {
        const rec = await new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_CONFIG, 'readonly');
          const req = tx.objectStore(STORE_CONFIG).get('site-config');
          req.onsuccess = () => resolve(req.result || null);
          req.onerror = () => reject(req.error);
        });
        if (!rec) {
          await this.saveAdminConfig(defaults);
          return defaults;
        }
        return { ...defaults, ...rec };
      } catch (_) {
        return defaults;
      }
    }

    async saveAdminConfig(cfg) {
      const record = { ...cfg, id: 'site-config' };
      const res = await this._put(STORE_CONFIG, record);
      if (res === null) this.memoryStores.config = record;
      return record;
    }
  }

  window.ShowcaseDB = ShowcaseDB;
  window.makeCoverSvg = makeCoverSvg;
  window.hashPassword = hashPassword;
  window.verifyPassword = verifyPassword;
  window.generateSecureOtp = generateSecureOtp;
})();
