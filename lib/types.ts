export type QuizOption = {
  id: string;
  label: string;
  egenScore: number;
  tetoScore: number;
};

export type QuizQuestion = {
  id: string;
  prompt: string;
  options: QuizOption[];
};
