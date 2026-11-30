import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { ConfigService } from './config.service';
import { SoundService } from './sound.service';
import {
  advanceRound,
  applyAnswer,
  choosePrize,
  createRound,
  isQuestionAnswered,
} from './game-rules';
import { AnswerConfig, GameConfig, QuestionConfig } from '../models/game-config.model';
import { PrizeKind, RoundState } from '../models/round-state.model';

const STORAGE_KEY = 'birthday-game:round';

export function isValidRound(value: unknown, config: GameConfig): value is RoundState {
  const r = value as RoundState;
  if (!r || typeof r !== 'object' || !Array.isArray(r.questionOrder) || !Array.isArray(r.answers)) {
    return false;
  }
  const ids = config.questions.map((q) => q.id).sort();
  const saved = [...r.questionOrder].sort();
  return (
    ids.length === saved.length &&
    ids.every((id, i) => id === saved[i]) &&
    typeof r.currentIndex === 'number' &&
    !!r.answerOrders &&
    typeof r.phase === 'string'
  );
}

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly configService = inject(ConfigService);
  private readonly sound = inject(SoundService);

  readonly round = signal<RoundState | null>(null);
  readonly config = this.configService.config;

  readonly phase = computed(() => (this.round() ? this.round()!.phase : 'welcome'));
  readonly balance = computed(() => this.round()?.balance ?? 0);
  readonly total = computed(() => this.config()?.questions.length ?? 0);
  readonly currentNumber = computed(() => Math.min((this.round()?.currentIndex ?? 0) + 1, this.total()));

  readonly currentQuestion = computed<QuestionConfig | null>(() => {
    const cfg = this.config();
    const r = this.round();
    if (!cfg || !r || r.phase !== 'question') {
      return null;
    }
    return cfg.questions.find((q) => q.id === r.questionOrder[r.currentIndex]) ?? null;
  });

  readonly currentAnswers = computed<AnswerConfig[]>(() => {
    const q = this.currentQuestion();
    const r = this.round();
    if (!q || !r) {
      return [];
    }
    const order = r.answerOrders[String(q.id)] ?? q.answers.map((a) => a.id);
    return order.map((id) => q.answers.find((a) => a.id === id)!).filter(Boolean);
  });

  readonly currentRecord = computed(() => {
    const r = this.round();
    return r && isQuestionAnswered(r) ? r.answers[r.currentIndex] : null;
  });

  constructor() {
    effect(() => {
      const r = this.round();
      try {
        if (r) {
          sessionStorage.setItem(STORAGE_KEY, JSON.stringify(r));
        }
      } catch {
        /* storage indisponível */
      }
    });
  }

  restore(): void {
    const cfg = this.config();
    if (!cfg) {
      return;
    }
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (isValidRound(parsed, cfg)) {
          this.round.set(parsed);
          return;
        }
        sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      /* ignora estado corrompido */
    }
  }

  start(): void {
    const cfg = this.config();
    if (cfg) {
      this.sound.unlock();
      this.sound.start();
      this.round.set(createRound(cfg));
    }
  }

  restart(): void {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      /* noop */
    }
    this.round.set(null);
  }

  answer(answerId: string): void {
    const cfg = this.config();
    const q = this.currentQuestion();
    const r = this.round();
    if (cfg && q && r) {
      const updated = applyAnswer(r, q, answerId, cfg.game.questionReward);
      if (updated !== r) {
        const correct = updated.answers[updated.answers.length - 1].correct;
        correct ? this.sound.correct() : this.sound.wrong();
      }
      this.round.set(updated);
    }
  }

  next(): void {
    const r = this.round();
    if (r) {
      const updated = advanceRound(r);
      if (updated.phase === 'prize' && r.phase !== 'prize') {
        this.sound.celebrate();
      }
      this.round.set(updated);
    }
  }

  pickPrize(choice: PrizeKind): void {
    const cfg = this.config();
    const r = this.round();
    if (cfg && r) {
      const updated = choosePrize(r, choice, cfg.prize.surpriseEnabled);
      if (updated.phase === 'money') {
        this.sound.correct();
      }
      this.round.set(updated);
    }
  }
}
