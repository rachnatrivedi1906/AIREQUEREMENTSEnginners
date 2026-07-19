import axios from "axios";
import type {
  ProjectInput,
  QuestionsResponse,
  DocsInput,
  DocsResponse,
} from "../types/project";

const client = axios.create({
  baseURL: "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
  timeout: 300_000, // 5 minutes — LLM can be slow
});

export const api = {
  health: () => client.get<{ status: string }>("/health"),

  generateQuestions: (data: ProjectInput) =>
    client.post<QuestionsResponse>("/generate-questions", data),

  generateDocumentation: (data: DocsInput) =>
    client.post<DocsResponse>("/generate-docs", data),
};
