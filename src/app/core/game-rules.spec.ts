import { createRound, applyAnswer, advanceRound, choosePrize, calculateBalance, shuffle } from './game-rules';
import { GameConfig } from '../models/game-config.model';
import { validateConfig } from './config.service';
import { formatBrl } from './format';

function makeConfig(overrides: Partial<GameConfig['game']> = {}, surprise = true): GameConfig {
  const answers = (correctId: string) =>
    ['a', 'b', 'c', 'd'].map((id) => ({ id, text: id, correct: id === correctId }));
  return {
    game: {
      title: 't', birthdayPerson: 'p', age: 25, birthdayDate: '24/12', welcomeMessage: '', congratsMessage: '',
      currency: 'BRL', questionReward: 100, shuffleQuestions: false, shuffleAnswers: false, ...overrides,
    },
    prize: {
      surpriseEnabled: surprise, surpriseTitle: '', surpriseMessage: '', surpriseRedirectMessage: '',
      giftDescription: '', giftImage: '', moneyMessage: '',
    },
    questions: [
      { id: 1, question: 'q1', image: '', answers: answers('a') },
      { id: 2, question: 'q2', image: '', answers: answers('b') },
    ],
  };
}

describe('game rules', () => {
  it('balance = correct answers x reward, wrong answers never reduce it', () => {
    const cfg = makeConfig();
    let r = createRound(cfg);
    r = applyAnswer(r, cfg.questions[0], 'a', 100);
    expect(r.balance).toBe(100);
    r = advanceRound(r);
    r = applyAnswer(r, cfg.questions[1], 'a', 100);
    expect(r.balance).toBe(100);
    expect(r.correctCount).toBe(1);
    expect(calculateBalance(3, 50)).toBe(150);
  });

  it('does not allow answering twice or advancing without answering', () => {
    const cfg = makeConfig();
    let r = createRound(cfg);
    expect(advanceRound(r)).toBe(r);
    r = applyAnswer(r, cfg.questions[0], 'b', 100);
    const again = applyAnswer(r, cfg.questions[0], 'a', 100);
    expect(again.answers.length).toBe(1);
    expect(again.balance).toBe(0);
  });

  it('moves to prize phase after the last question', () => {
    const cfg = makeConfig();
    let r = createRound(cfg);
    for (const q of cfg.questions) {
      r = advanceRound(applyAnswer(r, q, 'a', 100));
    }
    expect(r.phase).toBe('prize');
  });

  it('surpriseEnabled=true forces the surprise; false respects the choice', () => {
    const base = { ...createRound(makeConfig()), phase: 'prize' as const };
    expect(choosePrize(base, 'money', true).phase).toBe('reveal');
    expect(choosePrize(base, 'money', false).phase).toBe('money');
    expect(choosePrize(base, 'surprise', false).phase).toBe('reveal');
  });

  it('shuffles with persisted orders and keeps all items', () => {
    const cfg = makeConfig({ shuffleQuestions: true, shuffleAnswers: true });
    const r = createRound(cfg, () => 0.1);
    expect([...r.questionOrder].sort()).toEqual([1, 2]);
    expect(r.answerOrders['1'].length).toBe(4);
    expect(shuffle([1, 2, 3], () => 0.5).length).toBe(3);
  });

  it('validates config and formats BRL', () => {
    expect(validateConfig(makeConfig())).toBeNull();
    const bad = makeConfig();
    bad.questions[0].answers[1].correct = true;
    expect(validateConfig(bad)).toContain('exatamente 1 correta');
    expect(formatBrl(1234.5)).toBe('R$ 1.234,50');
  });
});
