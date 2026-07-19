export interface ProjectInput {
  project_name: string;
  description: string;
}

export interface QuestionsResponse {
  questions: string[];
}

export interface AnswerItem {
  question: string;
  answer: string;
}

export interface DocsInput {
  idea: string;
  answers: AnswerItem[];
}

export interface DocsResponse {
  markdown: string;
}

export interface AppState {
  projectName: string;
  description: string;
  questions: string[];
  answers: AnswerItem[];
  documentation: string;
}
