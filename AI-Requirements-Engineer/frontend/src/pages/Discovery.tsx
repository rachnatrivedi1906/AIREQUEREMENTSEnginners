import { useNavigate } from "react-router-dom";
import DiscoveryForm from "../components/DiscoveryForm";
import type { AppState, AnswerItem } from "../types/project";

interface DiscoveryPageProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Discovery({ state, setState }: DiscoveryPageProps) {
  const navigate = useNavigate();

  if (!state.questions.length) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 pt-20">
        <p className="text-gray-400">No questions yet. Start from the Project step.</p>
        <button
          onClick={() => navigate("/project")}
          className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-400"
        >
          Go to Project
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-screen px-6 pb-16 pt-28">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            Step 2 of 3
          </span>
          <h1 className="text-3xl font-extrabold text-gray-100 md:text-4xl">
            Discovery Session
          </h1>
          <p className="mt-2 text-gray-400">
            Answer each question so we can generate complete documentation.
          </p>
        </div>

        <DiscoveryForm
          idea={`${state.projectName}: ${state.description}`}
          questions={state.questions}
          initialAnswers={state.answers}
          onSuccess={(answers: AnswerItem[], documentation: string) => {
            setState((prev) => ({ ...prev, answers, documentation }));
          }}
        />
      </div>
    </section>
  );
}
