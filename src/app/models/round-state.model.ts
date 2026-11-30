export type GamePhase = 'welcome' | 'question' | 'prize' | 'money' | 'reveal';
export type PrizeKind = 'money' | 'surprise';

export interface AnswerRecord {
  questionId: number;
  answerId: string;
  correct: boolean;
}

export interface RoundState {
  roundId: string;
  phase: GamePhase;
  questionOrder: number[];
  answerOrders: Record<string, string[]>;
  currentIndex: number;
  answers: AnswerRecord[];
  correctCount: number;
  balance: number;
  chosenPrize: PrizeKind | null;
  finalPrize: PrizeKind | null;
}
