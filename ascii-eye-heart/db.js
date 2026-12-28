(() => {
  'use strict';

  const DB_NAME = 'IrisVaultDB';
  const DB_VERSION = 3;
  const STORE_PROJECTS = 'projects';
  const STORE_USERS = 'users';
  const STORE_FEEDBACK = 'feedback';
  const STORE_CONFIG = 'config';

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
      .replace(/"/g, '&quot;');
  }

  function makeTextFile(name, content, type = 'text/plain') {
    const blob = new Blob([content], { type });
    return { name, size: blob.size, type, blob };
  }

  async function hashPassword(password) {
    const text = String(password || '');
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const data = new TextEncoder().encode(text);
      const buf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv-${(h >>> 0).toString(16)}`;
  }

  async function getStarterUsers() {
    const passHash = await hashPassword('demo1234');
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
        passwordHash: passHash,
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
        passwordHash: passHash,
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
          'Drop builds, binaries, or documentation archives into your Steam-style showcase for effortless sharing.',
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
      this.memoryProjects = null;
      this.memoryUsers = null;
      this.memoryFeedback = [];
      this.memoryConfig = null;
    }

    async open() {
      if (this.db) return this.db;
      if (this.openPromise) return this.openPromise;

      this.openPromise = new Promise((resolve) => {
        if (!window.indexedDB) {
          this.memoryProjects = getStarterProjects();
          resolve(null);
          return;
        }

        let settled = false;
        const fallbackToMemory = async () => {
          if (settled) return;
          settled = true;
          if (!this.memoryProjects) this.memoryProjects = getStarterProjects();
          if (!this.memoryUsers) this.memoryUsers = await getStarterUsers();
          resolve(null);
        };

        // Fail-safe timeout in case browser blocks IndexedDB or another tab holds an older version
        const timer = setTimeout(fallbackToMemory, 900);

        try {
          const req = indexedDB.open(DB_NAME, DB_VERSION);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_PROJECTS)) {
              db.createObjectStore(STORE_PROJECTS, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(STORE_USERS)) {
              db.createObjectStore(STORE_USERS, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(STORE_FEEDBACK)) {
              db.createObjectStore(STORE_FEEDBACK, { keyPath: 'id' });
            }
            if (!db.objectStoreNames.contains(STORE_CONFIG)) {
              db.createObjectStore(STORE_CONFIG, { keyPath: 'id' });
            }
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

    async getAllProjects() {
      await this.open();
      if (!this.db) {
        if (!this.memoryProjects) this.memoryProjects = getStarterProjects();
        return [...this.memoryProjects].sort((a, b) => b.createdAt - a.createdAt);
      }
      try {
        const items = await new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_PROJECTS, 'readonly');
          const req = tx.objectStore(STORE_PROJECTS).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });

        if (items.length === 0) {
          const starters = getStarterProjects();
          for (const p of starters) await this.saveProject(p);
          return starters.sort((a, b) => b.createdAt - a.createdAt);
        }
        return items
          .map((p) => (p.ownerId ? p : { ...p, ownerId: 'user-younes', ownerName: 'Younes Dev' }))
          .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      } catch (_) {
        this.db = null;
        if (!this.memoryProjects) this.memoryProjects = getStarterProjects();
        return [...this.memoryProjects].sort((a, b) => b.createdAt - a.createdAt);
      }
    }

    async saveProject(project) {
      await this.open();
      if (!this.db) {
        const idx = this.memoryProjects.findIndex((p) => p.id === project.id);
        if (idx >= 0) this.memoryProjects[idx] = project;
        else this.memoryProjects.unshift(project);
        return project;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_PROJECTS, 'readwrite');
        const req = tx.objectStore(STORE_PROJECTS).put(project);
        req.onsuccess = () => resolve(project);
        req.onerror = () => reject(req.error);
      });
    }

    async deleteProject(id) {
      await this.open();
      if (!this.db) {
        this.memoryProjects = this.memoryProjects.filter((p) => p.id !== id);
        return;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_PROJECTS, 'readwrite');
        const req = tx.objectStore(STORE_PROJECTS).delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }

    async getAllUsers() {
      await this.open();
      if (!this.db) {
        if (!this.memoryUsers) this.memoryUsers = await getStarterUsers();
        return [...this.memoryUsers];
      }
      try {
        const items = await new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_USERS, 'readonly');
          const req = tx.objectStore(STORE_USERS).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });

        if (items.length === 0) {
          const starters = await getStarterUsers();
          for (const u of starters) await this.saveUser(u);
          return starters;
        }
        return items;
      } catch (_) {
        this.db = null;
        if (!this.memoryUsers) this.memoryUsers = await getStarterUsers();
        return [...this.memoryUsers];
      }
    }

    async saveUser(user) {
      await this.open();
      if (!this.db) {
        if (!this.memoryUsers) this.memoryUsers = await getStarterUsers();
        const idx = this.memoryUsers.findIndex((u) => u.id === user.id);
        if (idx >= 0) this.memoryUsers[idx] = user;
        else this.memoryUsers.push(user);
        return user;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_USERS, 'readwrite');
        const req = tx.objectStore(STORE_USERS).put(user);
        req.onsuccess = () => resolve(user);
        req.onerror = () => reject(req.error);
      });
    }

    async deleteUser(id) {
      await this.open();
      if (!this.db) {
        this.memoryUsers = (this.memoryUsers || []).filter((u) => u.id !== id);
        return;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_USERS, 'readwrite');
        const req = tx.objectStore(STORE_USERS).delete(id);
        req.onsuccess = () => resolve();
        req.onerror = () => reject(req.error);
      });
    }

    async getAllFeedback() {
      await this.open();
      if (!this.db) return [...this.memoryFeedback];
      try {
        const items = await new Promise((resolve, reject) => {
          const tx = this.db.transaction(STORE_FEEDBACK, 'readonly');
          const req = tx.objectStore(STORE_FEEDBACK).getAll();
          req.onsuccess = () => resolve(req.result || []);
          req.onerror = () => reject(req.error);
        });
        return items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
      } catch (_) {
        return [...this.memoryFeedback];
      }
    }

    async saveFeedback(item) {
      await this.open();
      if (!this.db) {
        const idx = this.memoryFeedback.findIndex((f) => f.id === item.id);
        if (idx >= 0) this.memoryFeedback[idx] = item;
        else this.memoryFeedback.unshift(item);
        return item;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_FEEDBACK, 'readwrite');
        const req = tx.objectStore(STORE_FEEDBACK).put(item);
        req.onsuccess = () => resolve(item);
        req.onerror = () => reject(req.error);
      });
    }

    async getAdminConfig() {
      await this.open();
      const defaultPass = await hashPassword('iris-dev-admin');
      const defaults = {
        id: 'site-config',
        adminPassHash: defaultPass,
        senderEmail: 'developer@irisvault.local',
        deliveryMode: 'demo',
        emailjsServiceId: '',
        emailjsTemplateId: '',
        emailjsPublicKey: '',
        webhookUrl: '',
      };
      if (!this.db) {
        if (!this.memoryConfig) this.memoryConfig = defaults;
        return this.memoryConfig;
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
      await this.open();
      if (!this.db) {
        this.memoryConfig = cfg;
        return cfg;
      }
      return new Promise((resolve, reject) => {
        const tx = this.db.transaction(STORE_CONFIG, 'readwrite');
        const req = tx.objectStore(STORE_CONFIG).put({ ...cfg, id: 'site-config' });
        req.onsuccess = () => resolve(cfg);
        req.onerror = () => reject(req.error);
      });
    }
  }

  window.ShowcaseDB = ShowcaseDB;
  window.makeCoverSvg = makeCoverSvg;
  window.hashPassword = hashPassword;
})();
