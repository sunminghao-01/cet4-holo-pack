/**
 * 原生 Web Audio API 程序化声效合成器（零外部音频文件，独立原创实现）
 */
const MUTE_KEY = 'cet4-classroom-muted';

export class AudioSynth {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem(MUTE_KEY) === '1';
    } catch {}
  }

  ensureContext() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return false;
      this.ctx = new Ctx({ latencyHint: 'interactive' });
      this.master = this.ctx.createGain();
      this.master.gain.value = this.muted ? 0 : 0.65;
      this.master.connect(this.ctx.destination);

      const len = Math.floor(this.ctx.sampleRate * 1.2);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return true;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(this.muted ? 0 : 0.65, this.ctx.currentTime, 0.015);
    }
    try {
      localStorage.setItem(MUTE_KEY, this.muted ? '1' : '0');
    } catch {}
    if (!this.muted) this.playClick();
    return this.muted;
  }

  playTone(freq, { dur = 0.14, type = 'sine', gain = 0.12, delay = 0, slideTo = null } = {}) {
    if (this.muted || !this.ensureContext()) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  playNoise({ freq = 2200, q = 1.2, dur = 0.12, gain = 0.14, delay = 0 } = {}) {
    if (this.muted || !this.ensureContext()) return;
    const t = this.ctx.currentTime + delay;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, t);
    filter.Q.value = q;
    const env = this.ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(gain, t + 0.01);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(env).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  playClick() {
    this.playTone(760, { dur: 0.055, gain: 0.06, slideTo: 980 });
  }

  playShake(rank = 2) {
    this.playNoise({ freq: 2600, q: 1.5, dur: 0.08, gain: 0.12 });
    const base = 440 + rank * 75;
    this.playTone(base, { dur: 0.18, type: 'triangle', gain: 0.08, delay: 0.04, slideTo: base * 1.15 });
  }

  playTearTick(progress = 0.5) {
    this.playNoise({ freq: 1800 + progress * 2400, q: 1.8, dur: 0.045, gain: 0.09 });
  }

  playPackBurst(isGod = false) {
    this.playNoise({ freq: 1400, q: 0.7, dur: 0.24, gain: 0.18 });
    const chord = isGod ? [523.25, 659.25, 783.99, 1046.5, 1318.5] : [440, 554.37, 659.25, 880];
    chord.forEach((f, i) => {
      this.playTone(f, { dur: 0.36, type: 'triangle', gain: 0.09, delay: i * 0.045 });
    });
  }

  playCardFlip(rarity = 'common') {
    this.playNoise({ freq: 2400, q: 0.9, dur: 0.09, gain: 0.08 });
    const chords = {
      common: [523.25],
      rare: [523.25, 659.25],
      holo: [587.33, 739.99, 880],
      ultra: [523.25, 659.25, 783.99, 1046.5],
      secret: [523.25, 659.25, 783.99, 987.77, 1318.5],
    };
    const notes = chords[rarity] || chords.common;
    notes.forEach((f, idx) => {
      this.playTone(f, { dur: 0.26 + idx * 0.06, type: idx === 0 ? 'triangle' : 'sine', gain: 0.085, delay: 0.02 + idx * 0.05 });
    });
  }

  playSuccess() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      this.playTone(f, { dur: 0.22, type: 'triangle', gain: 0.09, delay: idx * 0.055 });
    });
  }

  playError() {
    this.playTone(220, { dur: 0.16, type: 'sawtooth', gain: 0.07, slideTo: 165 });
  }

  playCollect() {
    this.playTone(660, { dur: 0.14, type: 'sine', gain: 0.07, slideTo: 1046 });
  }
}
