(() => {
  'use strict';

  /**
   * Auto-starting Ambient Soundtrack Engine
   * Synthesizes a lush, melodic 16-second seamless loop into an in-memory WAV Blob
   * and plays it automatically via an <audio autoplay loop> element without
   * prompting the user. Falls back to silent resume on first interaction only if
   * the browser's autoplay guard blocks unmuted playback.
   */
  class AutoMusicPlayer {
    constructor() {
      this.audio = new Audio();
      this.audio.loop = true;
      this.audio.autoplay = true;
      this.audio.volume = 0.48;
      let savedMuted = false;
      try { savedMuted = localStorage.getItem('irisvault_bgm_muted') === '1'; } catch (_) {}
      this.muted = savedMuted;
      this.audio.muted = savedMuted;
      this.isPlaying = false;
      this.customUrl = null;
      this.trackName = 'Oculus Atelier (Built-in Ambient)';
      this.onStateChange = null;

      this.wavUrl = this.buildAmbientLoopWav();
      this.audio.src = this.wavUrl;
      this.audio.id = 'bgm-player';
      this.audio.hidden = true;
      if (document.body) {
        document.body.appendChild(this.audio);
      } else {
        document.addEventListener('DOMContentLoaded', () => document.body.appendChild(this.audio), { once: true });
      }

      this.audio.addEventListener('play', () => {
        this.isPlaying = true;
        this.emit();
      });
      this.audio.addEventListener('pause', () => {
        this.isPlaying = false;
        this.emit();
      });

      this.attemptAutoplay();
    }

    emit() {
      if (typeof this.onStateChange === 'function') {
        this.onStateChange({
          playing: this.isPlaying && !this.muted,
          muted: this.muted,
          trackName: this.trackName,
        });
      }
    }

    attemptAutoplay() {
      const tryPlay = () => {
        const p = this.audio.play();
        if (p && typeof p.then === 'function') {
          p.then(() => {
            this.isPlaying = true;
            this.emit();
          }).catch(() => {
            // Browser blocked unmuted autoplay before first interaction;
            // silently engage on the earliest passive gesture without prompting.
            const resumeOnce = () => {
              this.audio.play().then(() => {
                this.isPlaying = true;
                this.emit();
              }).catch(() => {});
              window.removeEventListener('pointerdown', resumeOnce, true);
              window.removeEventListener('keydown', resumeOnce, true);
              window.removeEventListener('wheel', resumeOnce, true);
              window.removeEventListener('touchstart', resumeOnce, true);
            };
            window.addEventListener('pointerdown', resumeOnce, { capture: true, once: true });
            window.addEventListener('keydown', resumeOnce, { capture: true, once: true });
            window.addEventListener('wheel', resumeOnce, { capture: true, once: true, passive: true });
            window.addEventListener('touchstart', resumeOnce, { capture: true, once: true, passive: true });
          });
        }
      };

      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', tryPlay, { once: true });
      } else {
        tryPlay();
      }
    }

    setVolume(vol) {
      const v = Math.max(0, Math.min(1, Number(vol)));
      this.audio.volume = v;
      this.emit();
    }

    setMuted(muted) {
      this.muted = Boolean(muted);
      this.audio.muted = this.muted;
      try { localStorage.setItem('irisvault_bgm_muted', this.muted ? '1' : '0'); } catch (_) {}
      if (!this.muted && this.audio.paused) {
        this.audio.play().catch(() => {});
      }
      this.emit();
    }

    toggleMute() {
      this.setMuted(!this.muted);
    }

    loadCustomTrack(file) {
      if (!file) return;
      if (this.customUrl) URL.revokeObjectURL(this.customUrl);
      this.customUrl = URL.createObjectURL(file);
      this.trackName = file.name;
      this.audio.src = this.customUrl;
      this.audio.muted = this.muted;
      this.audio.play().catch(() => {});
      this.emit();
    }

    /**
     * Generates a seamless 16-second ambient synth-pad + chime arpeggio WAV file in memory.
     */
    buildAmbientLoopWav() {
      const sampleRate = 22050;
      const duration = 16.0;
      const numSamples = Math.floor(sampleRate * duration);
      const buffer = new ArrayBuffer(44 + numSamples * 2);
      const view = new DataView(buffer);

      const writeStr = (offset, str) => {
        for (let i = 0; i < str.length; i++) {
          view.setUint8(offset + i, str.charCodeAt(i));
        }
      };

      writeStr(0, 'RIFF');
      view.setUint32(4, 36 + numSamples * 2, true);
      writeStr(8, 'WAVE');
      writeStr(12, 'fmt ');
      view.setUint32(16, 16, true);
      view.setUint16(20, 1, true); // PCM
      view.setUint16(22, 1, true); // Mono
      view.setUint32(24, sampleRate, true);
      view.setUint32(28, sampleRate * 2, true);
      view.setUint16(32, 2, true);
      view.setUint16(34, 16, true);
      writeStr(36, 'data');
      view.setUint32(40, numSamples * 2, true);

      // 4-bar chord progression (4s per bar = 16s seamless loop): Dm9 -> Bbmaj7 -> Fmaj7 -> Am7
      const chords = [
        [146.83, 220.00, 261.63, 329.63], // Dm9
        [116.54, 174.61, 220.00, 293.66], // Bbmaj7
        [174.61, 220.00, 261.63, 329.63], // Fmaj7
        [110.00, 164.81, 196.00, 261.63], // Am7
      ];
      const bassRoots = [73.42, 58.27, 87.31, 55.00];
      const arpNotes = [
        293.66, 349.23, 440.00, 523.25, 440.00, 349.23, 329.63, 293.66,
        233.08, 293.66, 349.23, 440.00, 349.23, 293.66, 261.63, 233.08,
        261.63, 349.23, 440.00, 523.25, 659.25, 523.25, 440.00, 349.23,
        220.00, 261.63, 329.63, 392.00, 523.25, 392.00, 329.63, 261.63,
      ];

      const TWO_PI = Math.PI * 2;
      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;
        const barIdx = Math.floor(t / 4.0) % 4;
        const barT = t - barIdx * 4.0;
        const chord = chords[barIdx];

        // Smooth crossfade envelope per 4-second chord bar for zero clicks on loop wrap
        const barEnv =
          Math.min(1.0, barT / 0.35) * Math.min(1.0, (4.0 - barT) / 0.35);

        // Warm electric-pad chord
        let pad = 0;
        for (let n = 0; n < chord.length; n++) {
          const f = chord[n];
          const detune = 1 + (n - 1.5) * 0.0018;
          pad += Math.sin(TWO_PI * f * detune * t) * 0.11;
          pad += Math.sin(TWO_PI * f * 2 * t) * 0.025;
        }
        pad *= barEnv;

        // Deep warm sub-bass swell
        const bass = Math.sin(TWO_PI * bassRoots[barIdx] * t) * 0.22 * barEnv;

        // Soft 0.5s bell-chime arpeggio (32 steps across 16s)
        const stepIdx = Math.floor(t / 0.5) % arpNotes.length;
        const stepT = t - Math.floor(t / 0.5) * 0.5;
        const bellEnv = Math.exp(-stepT * 5.2) * Math.min(1.0, stepT / 0.012);
        const arpF = arpNotes[stepIdx];
        const bell =
          (Math.sin(TWO_PI * arpF * t) * 0.12 +
            Math.sin(TWO_PI * arpF * 2.0 * t) * 0.04) *
          bellEnv;

        // Gentle heartbeat kick pulse every 1.0s
        const beatT = t % 1.0;
        const kickEnv = Math.exp(-beatT * 14.0);
        const kickFreq = 46 + 48 * Math.exp(-beatT * 28.0);
        const kick = Math.sin(TWO_PI * kickFreq * beatT) * 0.16 * kickEnv;

        const mix = Math.tanh((pad + bass + bell + kick) * 0.95);
        const sample = Math.max(-1, Math.min(1, mix));
        view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
      }

      const blob = new Blob([buffer], { type: 'audio/wav' });
      return URL.createObjectURL(blob);
    }
  }

  window.AutoMusicPlayer = AutoMusicPlayer;
})();
