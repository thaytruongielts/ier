
export enum QuestionType {
  YES_NO = 'YES_NO',
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TEXT_INPUT = 'TEXT_INPUT',
  PARAGRAPH_SELECT = 'PARAGRAPH_SELECT'
}

export interface Question {
  id: number;
  text: string;
  type: QuestionType;
  options?: string[];
  contextId: string; // Refers to which paragraph/section this question belongs to
  placeholder?: string;
  hint?: string;
}

export interface ParagraphContext {
  id: string;
  title: string;
  content: string;
}

export interface UserAnswer {
  questionId: number;
  answer: string;
  isCorrect?: boolean | null;
  feedback?: string;
}

export interface GradingResult {
  isCorrect: boolean;
  explanation?: string;
}
