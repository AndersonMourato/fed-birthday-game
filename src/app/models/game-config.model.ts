export interface GameSettings {
  title: string;
  birthdayPerson: string;
  age: number;
  birthdayDate: string;
  welcomeMessage: string;
  congratsMessage: string;
  currency: string;
  questionReward: number;
  shuffleQuestions: boolean;
  shuffleAnswers: boolean;
  soundEnabled?: boolean;
  musicEnabled?: boolean;
}

export interface PrizeSettings {
  surpriseEnabled: boolean;
  surpriseTitle: string;
  surpriseMessage: string;
  surpriseRedirectMessage: string;
  giftDescription: string;
  giftImage: string;
  moneyMessage: string;
}

export interface AnswerConfig {
  id: string;
  text: string;
  correct: boolean;
}

export interface QuestionConfig {
  id: number;
  question: string;
  image: string;
  answers: AnswerConfig[];
}

export interface GameConfig {
  game: GameSettings;
  prize: PrizeSettings;
  questions: QuestionConfig[];
}
