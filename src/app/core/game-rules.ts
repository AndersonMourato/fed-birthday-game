import { GameConfig, QuestionConfig } from '../models/game-config.model';
import { PrizeKind, RoundState } from '../models/round-state.model';

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function createRound(config: GameConfig, random: () => number = Math.random): RoundState {
  const ids = config.questions.map((q) => q.id);
  const questionOrder = config.game.shuffleQuestions ? shuffle(ids, random) : ids;
  const answerOrders: Record<string, string[]> = {};
  for (const q of config.questions) {
    const answerIds = q.answers.map((a) => a.id);
    answerOrders[String(q.id)] = config.game.shuffleAnswers ? shuffle(answerIds, random) : answerIds;
  }
  return {
    roundId: `${Date.now().toString(36)}-${Math.floor(random() * 1e6).toString(36)}`,
    phase: 'question',
    questionOrder,
    answerOrders,
    currentIndex: 0,
    answers: [],
    correctCount: 0,
    balance: 0,
    chosenPrize: null,
    finalPrize: null,
  };
}

export function calculateBalance(correctCount: number, reward: number): number {
  return correctCount * reward;
}

export function isQuestionAnswered(round: RoundState): boolean {
  return round.answers.length > round.currentIndex;
}

export function applyAnswer(
  round: RoundState,
  question: QuestionConfig,
  answerId: string,
  reward: number,
): RoundState {
  if (round.phase !== 'question' || isQuestionAnswered(round)) {
    return round;
  }
  if (round.questionOrder[round.currentIndex] !== question.id) {
    return round;
  }
  const answer = question.answers.find((a) => a.id === answerId);
  if (!answer) {
    return round;
  }
  const correctCount = round.correctCount + (answer.correct ? 1 : 0);
  return {
    ...round,
    answers: [...round.answers, { questionId: question.id, answerId, correct: answer.correct }],
    correctCount,
    balance: calculateBalance(correctCount, reward),
  };
}

export function advanceRound(round: RoundState): RoundState {
  if (round.phase !== 'question' || !isQuestionAnswered(round)) {
    return round;
  }
  const next = round.currentIndex + 1;
  if (next >= round.questionOrder.length) {
    return { ...round, currentIndex: next, phase: 'prize' };
  }
  return { ...round, currentIndex: next };
}

export function choosePrize(round: RoundState, choice: PrizeKind, surpriseEnabled: boolean): RoundState {
  if (round.phase !== 'prize') {
    return round;
  }
  const finalPrize: PrizeKind = surpriseEnabled ? 'surprise' : choice;
  return {
    ...round,
    chosenPrize: choice,
    finalPrize,
    phase: finalPrize === 'money' ? 'money' : 'reveal',
  };
}
