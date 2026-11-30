import { Injectable, inject } from '@angular/core';
import { ConfigService } from './config.service';

interface Note {
  freq: number;
  start: number;
  dur: number;
  type?: OscillatorType;
  gain?: number;
}

@Injectable({ providedIn: 'root' })
export class SoundService {
  private readonly cfg = inject(ConfigService);
  private ctx: AudioContext | null = null;
  private muted = false;
  private musicGain: GainNode | null = null;
  private musicTimer: ReturnType<typeof setInterval> | undefined;
  private nextBarTime = 0;
  private bar = 0;

  // 120 bpm: compasso de 2s com 8 colcheias de 0,25s
  private static readonly BAR = 2;
  private static readonly PROGRESSION = [
    { root: 131, chord: [262, 330, 392], melody: [784, 0, 784, 659, 784, 1047, 0, 784] },
    { root: 98, chord: [247, 294, 392], melody: [740, 0, 784, 740, 587, 0, 659, 0] },
    { root: 110, chord: [220, 262, 330], melody: [659, 0, 659, 523, 659, 880, 0, 659] },
    { root: 87, chord: [220, 262, 349], melody: [698, 0, 698, 880, 784, 698, 523, 0] },
  ];
  private noise: AudioBuffer | null = null;

  /** Deve ser chamado em um gesto do usuário para liberar o áudio no navegador. */
  unlock(): void {
    const ctx = this.context();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume();
    }
    this.startMusic();
  }

  toggleMute(): void {
    this.muted = !this.muted;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(this.muted ? 0 : 1, this.ctx.currentTime, 0.1);
    }
  }

  /** Música de fundo animada, sintetizada e em loop. */
  startMusic(): void {
    const ctx = this.context();
    if (!ctx || this.musicTimer || this.cfg.config()?.game.musicEnabled === false ||
        this.cfg.config()?.game.soundEnabled === false) {
      return;
    }
    this.musicGain = ctx.createGain();
    this.musicGain.gain.value = this.muted ? 0 : 1;
    this.musicGain.connect(ctx.destination);
    this.nextBarTime = ctx.currentTime + 0.1;
    this.scheduleBars();
    this.musicTimer = setInterval(() => this.scheduleBars(), 1000);
  }

  private scheduleBars(): void {
    const ctx = this.ctx;
    if (!ctx) {
      return;
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    while (this.nextBarTime < ctx.currentTime + 3) {
      this.scheduleBar(this.bar++ % SoundService.PROGRESSION.length, this.nextBarTime);
      this.nextBarTime += SoundService.BAR;
    }
  }

  private scheduleBar(index: number, t: number): void {
    const { root, chord, melody } = SoundService.PROGRESSION[index];
    const step = SoundService.BAR / 8;
    for (let i = 0; i < 8; i++) {
      const at = t + i * step;
      if (i % 2 === 0) {
        this.tone(root, at, step * 1.6, 0.05, 'triangle');
      } else {
        chord.forEach((f) => this.tone(f, at, step * 0.8, 0.014, 'square'));
      }
      if (i === 0 || i === 4) {
        this.kick(at);
      }
      this.hat(at + (i % 2 ? 0 : step / 2), i % 2 ? 0.03 : 0.018);
      if (melody[i]) {
        this.tone(melody[i], at, step * 1.3, 0.03, 'triangle');
      }
    }
  }

  private kick(t: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) {
      return;
    }
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.frequency.setValueAtTime(140, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.12);
    amp.gain.setValueAtTime(0.09, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.18);
    osc.connect(amp);
    amp.connect(this.musicGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  private hat(t: number, gain: number): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) {
      return;
    }
    if (!this.noise) {
      this.noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.1), ctx.sampleRate);
      const data = this.noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
    }
    const src = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const amp = ctx.createGain();
    src.buffer = this.noise;
    filter.type = 'highpass';
    filter.frequency.value = 7000;
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(filter);
    filter.connect(amp);
    amp.connect(this.musicGain);
    src.start(t);
    src.stop(t + 0.1);
  }

  private tone(freq: number, start: number, dur: number, gain: number, type: OscillatorType = 'sine'): void {
    const ctx = this.ctx;
    if (!ctx || !this.musicGain) {
      return;
    }
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    amp.gain.setValueAtTime(0.0001, start);
    amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, start + dur);
    osc.connect(amp);
    amp.connect(this.musicGain);
    osc.start(start);
    osc.stop(start + dur + 0.05);
  }

  tick(): void {
    this.play([{ freq: 880, start: 0, dur: 0.05, type: 'square', gain: 0.04 }]);
  }

  start(): void {
    this.play(this.arpeggio([523, 659, 784, 1047], 0.11));
  }

  correct(): void {
    this.play([
      { freq: 659, start: 0, dur: 0.14 },
      { freq: 880, start: 0.12, dur: 0.14 },
      { freq: 1319, start: 0.24, dur: 0.35 },
    ]);
  }

  wrong(): void {
    this.play([
      { freq: 220, start: 0, dur: 0.22, type: 'sawtooth', gain: 0.09 },
      { freq: 165, start: 0.2, dur: 0.38, type: 'sawtooth', gain: 0.09 },
    ]);
  }

  celebrate(): void {
    this.play([
      ...this.arpeggio([523, 659, 784, 1047, 1319], 0.13),
      { freq: 1047, start: 0.7, dur: 0.6, gain: 0.1 },
      { freq: 1319, start: 0.7, dur: 0.6, gain: 0.08 },
    ]);
  }

  gift(): void {
    this.play([
      ...this.arpeggio([392, 523, 659, 784, 1047, 1319, 1568], 0.09),
      { freq: 1568, start: 0.65, dur: 0.8, gain: 0.1 },
      { freq: 1047, start: 0.65, dur: 0.8, gain: 0.08 },
    ]);
  }

  private arpeggio(freqs: number[], step: number): Note[] {
    return freqs.map((freq, i) => ({ freq, start: i * step, dur: step * 1.6 }));
  }

  private context(): AudioContext | null {
    if (!this.ctx) {
      const Ctor =
        (window as unknown as { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext })
          .AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      try {
        this.ctx = Ctor ? new Ctor() : null;
      } catch {
        this.ctx = null;
      }
    }
    return this.ctx;
  }

  private play(notes: Note[]): void {
    const enabled = this.cfg.config()?.game.soundEnabled !== false;
    const ctx = this.context();
    if (!enabled || this.muted || !ctx) {
      return;
    }
    if (ctx.state === 'suspended') {
      ctx.resume();
    }
    const now = ctx.currentTime;
    for (const n of notes) {
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      const t0 = now + n.start;
      osc.type = n.type ?? 'triangle';
      osc.frequency.setValueAtTime(n.freq, t0);
      amp.gain.setValueAtTime(0.0001, t0);
      amp.gain.exponentialRampToValueAtTime(n.gain ?? 0.12, t0 + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, t0 + n.dur);
      osc.connect(amp);
      amp.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + n.dur + 0.05);
    }
  }
}
