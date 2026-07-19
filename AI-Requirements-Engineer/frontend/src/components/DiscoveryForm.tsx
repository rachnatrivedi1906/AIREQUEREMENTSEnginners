import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MessagesSquare, ArrowRight } from "lucide-react";
import { api } from "../services/api";
import type { AnswerItem } from "../types/project";
import Loading from "./Loading";
import toast from "react-hot-toast";

interface DiscoveryFormProps {
  idea: string;
  questions: string[];
  initialAnswers?: AnswerItem[];
  onSuccess: (answers: AnswerItem[], documentation: string) => void;
}

const MAX_ANSWER = 600;

export default function DiscoveryForm({
  idea,
  questions,
  initialAnswers = [],
  onSuccess,
}: DiscoveryFormProps) {
  const [answers, setAnswers] = useState<string[]>(() =>
    questions.map((_, i) => initialAnswers[i]?.answer ?? "")
  );
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleAnswer = (i: number, val: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[i] = val.slice(0, MAX_ANSWER);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const unanswered = answers.filter((a) => !a.trim()).length;
    if (unanswered > 0) {
      toast.error(`Please answer all ${unanswered} remaining question(s).`);
      return;
    }
    setLoading(true);
    try {
      const answerItems: AnswerItem[] = questions.map((q, i) => ({
        question: q,
        answer: answers[i],
      }));
      const res = await api.generateDocumentation({ idea, answers: answerItems });
      onSuccess(answerItems, res.data.markdown);
      setTimeout(() => navigate("/results"), 50);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to generate documentation.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="mx-auto w-full max-w-2xl">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
          <Loading message="Generating Documentation..." />
        </div>
      </div>
    );
  }

  return (
    <div ref={topRef} className="mx-auto w-full max-w-2xl">
      <div className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
          <MessagesSquare size={20} />
        </div>
        <div>
          <h2 className="font-bold text-gray-100">Discovery Session</h2>
          <p className="text-sm text-gray-400">
            Answer each question to shape your documentation.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {questions.map((question, i) => (
          <div
            key={i}
            className="animate-fade-in rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="mb-3 flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-500 text-xs font-bold text-white">
                {i + 1}
              </span>
              <p className="font-medium text-gray-200">{question}</p>
            </div>
            <div>
              <div className="mb-1 flex justify-end">
                <span
                  className={`text-xs ${
                    answers[i]?.length > MAX_ANSWER * 0.9
                      ? "text-red-400"
                      : "text-gray-500"
                  }`}
                >
                  {answers[i]?.length ?? 0}/{MAX_ANSWER}
                </span>
              </div>
              <textarea
                value={answers[i] ?? ""}
                onChange={(e) => handleAnswer(i, e.target.value)}
                placeholder="Your answer…"
                rows={3}
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-gray-100 placeholder-gray-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>
        ))}

        <button
          type="submit"
          disabled={loading}
          className="group flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-500/20 transition-all duration-200 hover:bg-blue-400 hover:shadow-blue-400/30 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Generate Documentation
          <ArrowRight
            size={20}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </form>
    </div>
  );
}
