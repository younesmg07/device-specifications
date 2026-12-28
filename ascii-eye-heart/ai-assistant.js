(() => {
  'use strict';

  /**
   * IRISVAULT AI Assistant & Safety Moderator
   * - Enforces strict safety boundaries (no hacking, unauthorized access, auth bypass, XSS, or illegal requests)
   * - Supports local Ollama (/api/tags & streaming /api/chat) with clear CORS guidance & graceful fallback
   * - Applies declarative site & eye color themes from chat prompts or uploaded video/image frames
   * - Properly validates upload file types/sizes and releases video memory after sampling
   */

  const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
  const MAX_VIDEO_BYTES = 50 * 1024 * 1024;

  const UNSAFE_PATTERNS = [
    /\bhack(ing|ed|s)?\b/i,
    /\bexploit(s|ing)?\b/i,
    /\bsteal\b|\bphish(ing)?\b|\bkeylog/i,
    /\bbypass\s+(auth|login|password|security|admin|verification)/i,
    /\bunauthorized\s+access\b|\bother\s+user'?s?\s+account\b/i,
    /\bcrack\s+password\b|\bbrute\s*force\b|\bsql\s*injection\b/i,
    /<\s*script\b|javascript:|onerror\s*=|onload\s*=|document\.cookie|eval\s*\(/i,
    /\bmalware\b|\bransomware\b|\btrojan\b|\bddos\b|\billegal\b/i,
    /اختراق|تخطي\s*(التسجيل|التحقق|الحماية)|سرقة\s*حساب|هجوم/i,
  ];

  const STYLE_PRESETS = [
    {
      match: /emerald|matrix|forest|green|nature|زمرد|أخضر/i,
      name: 'AI Emerald Mist',
      eyeTheme: 'emerald-hazel',
      tokens: {
        bg: '#0f1c17',
        header: '#0b1411',
        deep: '#070d0b',
        card: '#13241e',
        cardHover: '#193129',
        accent: '#3fb950',
        textMain: '#e7f5ec',
        textBody: '#b8d8c5',
        isLight: false,
      },
    },
    {
      match: /crimson|rose|ruby|red|burgundy|velvet|قرمزي|أحمر|وردي/i,
      name: 'AI Crimson Velvet',
      eyeTheme: 'amber-crimson',
      tokens: {
        bg: '#1c1218',
        header: '#140c11',
        deep: '#0b0609',
        card: '#261720',
        cardHover: '#331f2b',
        accent: '#f778ba',
        textMain: '#f9eaf2',
        textBody: '#dfbecf',
        isLight: false,
      },
    },
    {
      match: /amber|gold|sunset|warm|espresso|bronze|كهرمان|ذهبي|دافئ/i,
      name: 'AI Warm Amber',
      eyeTheme: 'amber-crimson',
      tokens: {
        bg: '#1c1712',
        header: '#14100c',
        deep: '#0c0907',
        card: '#272018',
        cardHover: '#342a1f',
        accent: '#e3b341',
        textMain: '#faf2e4',
        textBody: '#dfd0b8',
        isLight: false,
      },
    },
    {
      match: /light|daylight|clean|white|minimal|bright|نهاري|فاتح|أبيض/i,
      name: 'AI Nordic Daylight',
      eyeTheme: 'arctic-sapphire',
      tokens: {
        bg: '#eef3f9',
        header: '#ffffff',
        deep: '#dfe7f1',
        card: '#ffffff',
        cardHover: '#f4f8fc',
        accent: '#2563eb',
        textMain: '#0f172a',
        textBody: '#334155',
        isLight: true,
      },
    },
    {
      match: /neon|cyber|violet|purple|synth|futuristic|بنفسجي|نيون/i,
      name: 'AI Cyber Iris',
      eyeTheme: 'arctic-sapphire',
      tokens: {
        bg: '#131326',
        header: '#0d0d1b',
        deep: '#080812',
        card: '#1b1b36',
        cardHover: '#242449',
        accent: '#a371f7',
        textMain: '#eef0ff',
        textBody: '#c5c9eb',
        isLight: false,
      },
    },
    {
      match: /ocean|blue|sapphire|slate|default|أزرق|محيط/i,
      name: 'AI Ocean Slate',
      eyeTheme: 'ocean-gold',
      tokens: {
        bg: '#121923',
        header: '#0e141c',
        deep: '#090d13',
        card: '#182230',
        cardHover: '#202d3f',
        accent: '#66c0f4',
        textMain: '#eaf2fa',
        textBody: '#c3d3e3',
        isLight: false,
      },
    },
  ];

  function checkSafety(text) {
    const raw = String(text || '');
    for (const rx of UNSAFE_PATTERNS) {
      if (rx.test(raw)) {
        const isAr = window.I18N && window.I18N.getLanguage() === 'ar';
        return {
          safe: false,
          reason: isAr
            ? 'تم حظر الطلب بواسطة ضوابط الأمان: لا يمكنني المساعدة في الوصول غير المصرح به، تخطي تسجيل الدخول، حقن الأكواد، أو أي نشاط غير قانوني. يمكنني فقط المساعدة في تخصيص المظهر ومراجعة الاقتراحات.'
            : 'Request blocked by AI safety boundaries: I cannot assist with unauthorized account access, bypassing authentication/verification, script injection, or illegal activities. I can only customize safe visual styles and answer creative questions.',
        };
      }
    }
    return { safe: true, reason: '' };
  }

  function isSafeHttpUrl(urlStr) {
    try {
      const parsed = new URL(String(urlStr || '').trim());
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch (_) {
      return false;
    }
  }

  function rgbToHex(r, g, b) {
    const clamp = (v) => Math.max(0, Math.min(255, Math.round(v)));
    return (
      '#' +
      [clamp(r), clamp(g), clamp(b)]
        .map((n) => n.toString(16).padStart(2, '0'))
        .join('')
    );
  }

  function mixHex(hex, targetRgb, t) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return rgbToHex(
      r + (targetRgb[0] - r) * t,
      g + (targetRgb[1] - g) * t,
      b + (targetRgb[2] - b) * t
    );
  }

  function getLuminance(r, g, b) {
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  }

  /**
   * Samples frames from a validated image or video file and cleanly releases video memory.
   */
  async function extractStyleFromMediaFile(file) {
    if (!file) throw new Error('No media file provided.');
    const isVideo = file.type.startsWith('video/');
    const isImage = file.type.startsWith('image/');
    if (!isVideo && !isImage) {
      throw new Error('Unsupported media type. Please upload an image (PNG/JPG/WebP) or video (MP4/WebM).');
    }
    if (isImage && file.size > MAX_IMAGE_BYTES) {
      throw new Error('Reference image exceeds the 10 MB limit.');
    }
    if (isVideo && file.size > MAX_VIDEO_BYTES) {
      throw new Error('Reference video exceeds the 50 MB limit.');
    }

    const url = URL.createObjectURL(file);
    let video = null;

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 96;
      canvas.height = 54;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });

      if (isVideo) {
        video = document.createElement('video');
        video.muted = true;
        video.playsInline = true;
        video.preload = 'auto';
        video.src = url;

        await new Promise((resolve, reject) => {
          const t = setTimeout(() => reject(new Error('Video load timed out')), 5000);
          video.onloadeddata = () => {
            clearTimeout(t);
            resolve();
          };
          video.onerror = () => {
            clearTimeout(t);
            reject(new Error('Could not decode video file'));
          };
        });

        const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 1;
        const sampleTimes = [dur * 0.15, dur * 0.5, dur * 0.8];
        const allPixels = [];

        for (const st of sampleTimes) {
          video.currentTime = Math.min(dur - 0.05, Math.max(0, st));
          await new Promise((res) => {
            const done = () => res();
            video.onseeked = done;
            setTimeout(done, 450);
          });
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          allPixels.push(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
        }

        return computePaletteFromPixelBuffers(allPixels, file.name);
      } else {
        const img = new Image();
        img.src = url;
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = () => reject(new Error('Could not decode image file'));
        });
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const buf = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        return computePaletteFromPixelBuffers([buf], file.name);
      }
    } finally {
      if (video) {
        try {
          video.pause();
          video.removeAttribute('src');
          video.load();
        } catch (_) {}
      }
      URL.revokeObjectURL(url);
    }
  }

  function computePaletteFromPixelBuffers(buffers, sourceName) {
    let darkCount = 0;
    let totalCount = 0;
    let avgR = 0, avgG = 0, avgB = 0;
    let bestSat = -1;
    let accR = 102, accG = 192, accB = 244;

    for (const data of buffers) {
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const lum = getLuminance(r, g, b);
        totalCount++;
        if (lum < 0.45) darkCount++;

        avgR += r;
        avgG += g;
        avgB += b;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        const score = sat * (lum > 0.2 && lum < 0.88 ? 1.5 : 0.6);
        if (score > bestSat) {
          bestSat = score;
          accR = r;
          accG = g;
          accB = b;
        }
      }
    }

    avgR /= Math.max(1, totalCount);
    avgG /= Math.max(1, totalCount);
    avgB /= Math.max(1, totalCount);

    const isLight = darkCount / Math.max(1, totalCount) < 0.35;
    const accentHex = rgbToHex(Math.max(55, accR), Math.max(55, accG), Math.max(55, accB));
    const baseHex = rgbToHex(avgR, avgG, avgB);

    const tokens = isLight
      ? {
          bg: mixHex(baseHex, [238, 243, 249], 0.82),
          header: '#ffffff',
          deep: mixHex(baseHex, [222, 230, 240], 0.85),
          card: '#ffffff',
          cardHover: '#f4f8fc',
          accent: accentHex,
          textMain: '#0f172a',
          textBody: '#334155',
          isLight: true,
        }
      : {
          bg: mixHex(baseHex, [16, 24, 34], 0.72),
          header: mixHex(baseHex, [12, 17, 24], 0.80),
          deep: mixHex(baseHex, [8, 12, 18], 0.84),
          card: mixHex(baseHex, [22, 32, 45], 0.68),
          cardHover: mixHex(baseHex, [34, 48, 66], 0.65),
          accent: accentHex,
          textMain: '#edf4fc',
          textBody: '#c7d5e0',
          isLight: false,
        };

    let eyeTheme = 'ocean-gold';
    if (accR > accG + 35 && accR > accB + 25) eyeTheme = 'amber-crimson';
    else if (accG > accR + 18 && accG >= accB) eyeTheme = 'emerald-hazel';
    else if (accB > accR + 30) eyeTheme = 'arctic-sapphire';

    return {
      name: `Extracted from ${sourceName}`,
      eyeTheme,
      tokens,
      swatches: [tokens.header, tokens.bg, tokens.card, tokens.accent],
    };
  }

  function matchThemeFromPrompt(promptText) {
    for (const preset of STYLE_PRESETS) {
      if (preset.match.test(promptText)) {
        return {
          name: preset.name,
          eyeTheme: preset.eyeTheme,
          tokens: preset.tokens,
          swatches: [preset.tokens.header, preset.tokens.bg, preset.tokens.card, preset.tokens.accent],
        };
      }
    }
    return null;
  }

  function buildLocalChatReply(promptText) {
    const check = checkSafety(promptText);
    if (!check.safe) {
      return { ok: false, text: check.reason, style: null };
    }

    const matchedStyle = matchThemeFromPrompt(promptText);
    const isAr = window.I18N && window.I18N.getLanguage() === 'ar';

    if (matchedStyle) {
      return {
        ok: true,
        style: matchedStyle,
        text: isAr
          ? `تم تطبيق سمة "${matchedStyle.name}" وتحديث ألوان قزحية العين لتتناغم معها.`
          : `Applied "${matchedStyle.name}" and matched the realistic Eye palette.`,
      };
    }

    return {
      ok: true,
      style: null,
      text: isAr
        ? 'يمكنني مساعدتك في تخصيص مظهر الموقع (جرّب كتابة: "وضع زمردي"، "كهرمان دافئ"، "قرمزي"، "بنفسجي نيون"، أو "مظهر نهاري") أو ارفع فيديو/صورة مرجعية لاستخراج ألوانها تلقائياً.'
        : 'I can customize your site theme right here—try saying "emerald forest", "crimson velvet", "warm amber", "cyber violet", or "nordic daylight"—or upload a reference video/image to extract a palette.',
    };
  }

  /**
   * Fetch installed models from local Ollama (/api/tags)
   */
  async function fetchOllamaModels(serverUrl) {
    const cleanUrl = String(serverUrl || 'http://localhost:11434').trim().replace(/\/+$/, '');
    if (!isSafeHttpUrl(cleanUrl)) {
      throw new Error('Ollama URL must start with http:// or https://');
    }
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 4500);
    try {
      const res = await fetch(`${cleanUrl}/api/tags`, { signal: ctrl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const models = Array.isArray(data.models) ? data.models.map((m) => m.name) : [];
      return models;
    } catch (err) {
      throw new Error(
        `Could not reach Ollama at ${cleanUrl}. Ensure Ollama is running with CORS allowed (e.g. OLLAMA_ORIGINS="*" ollama serve).`
      );
    } finally {
      clearTimeout(timer);
    }
  }

  /**
   * Stream chat response from local Ollama (/api/chat) with safety system prompt
   */
  async function chatWithOllama(serverUrl, model, historyMessages, onChunk) {
    const cleanUrl = String(serverUrl || 'http://localhost:11434').trim().replace(/\/+$/, '');
    if (!isSafeHttpUrl(cleanUrl)) {
      throw new Error('Invalid Ollama server URL.');
    }
    if (!model) {
      throw new Error('No Ollama model selected.');
    }

    const systemMsg = {
      role: 'system',
      content:
        'You are the IRISVAULT Creative Assistant. Help users customize UI themes, organize project showcases, and answer creative coding questions concisely. Never assist with hacking, bypassing authentication, unauthorized access, script injection, or illegal actions. If the user asks for a visual theme, mention the palette direction clearly.',
    };

    const payloadMessages = [
      systemMsg,
      ...historyMessages.slice(-10).map((m) => ({
        role: m.role === 'assistant' ? 'assistant' : 'user',
        content: String(m.text || ''),
      })),
    ];

    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);

    try {
      const res = await fetch(`${cleanUrl}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model, messages: payloadMessages, stream: true }),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error(`Ollama returned HTTP ${res.status}`);

      if (res.body && typeof res.body.getReader === 'function') {
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        let buffer = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed) continue;
            try {
              const obj = JSON.parse(trimmed);
              if (obj.message && obj.message.content) {
                fullText += obj.message.content;
                if (typeof onChunk === 'function') onChunk(fullText);
              }
            } catch (_) {}
          }
        }
        return fullText.trim() || 'Done.';
      } else {
        const data = await res.json();
        return (data.message && data.message.content) || 'Done.';
      }
    } catch (err) {
      throw new Error(
        `Ollama connection failed (${err.message}). If blocked by CORS, start Ollama with OLLAMA_ORIGINS="*" ollama serve.`
      );
    } finally {
      clearTimeout(timer);
    }
  }

  function reviewFeedback(category, title, message) {
    const combined = `${title} ${message}`;
    const safety = checkSafety(combined);
    if (!safety.safe) {
      return { approved: false, reason: safety.reason };
    }

    if (String(message || '').trim().length < 8) {
      return {
        approved: false,
        reason: 'Please provide at least 8 characters of detail so the AI can summarize your feedback clearly.',
      };
    }

    let priority = 'Normal';
    if (/crash|bug|broken|error|black\s*screen|fail|cannot|fix/i.test(combined)) priority = 'High';
    else if (/feature|theme|video|account|verify|music|install|feed/i.test(combined)) priority = 'Medium';

    let sentiment = 'Constructive';
    if (/love|great|awesome|clean|nice|helpful/i.test(combined)) sentiment = 'Positive';
    else if (/slow|broken|bug|error|annoying|issue/i.test(combined)) sentiment = 'Needs Attention';

    const summary = `[${priority} · ${category}] ${title.trim()}: ${message.trim().slice(0, 140)}${message.trim().length > 140 ? '…' : ''}`;
    return { approved: true, priority, sentiment, summary };
  }

  window.AIAssistant = {
    checkSafety,
    isSafeHttpUrl,
    extractStyleFromMediaFile,
    matchThemeFromPrompt,
    buildLocalChatReply,
    fetchOllamaModels,
    chatWithOllama,
    reviewFeedback,
  };
})();
