import ProjectForm from "../components/ProjectForm";
import type { AppState } from "../types/project";

interface ProjectPageProps {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
}

export default function Project({ state, setState }: ProjectPageProps) {
  return (
    <section className="min-h-screen px-6 pb-16 pt-28">
      <div className="mx-auto max-w-2xl">
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-400">
            Step 1 of 3
          </span>
          <h1 className="text-3xl font-extrabold text-gray-100 md:text-4xl">
            Define Your Project
          </h1>
          <p className="mt-2 text-gray-400">
            Tell us about your idea and we'll craft tailored discovery questions.
          </p>
        </div>

        <ProjectForm
          initialName={state.projectName}
          initialDesc={state.description}
          onSuccess={(projectName, description, questions) => {
            setState((prev) => ({
              ...prev,
              projectName,
              description,
              questions,
              answers: [],
              documentation: "",
            }));
          }}
        />
      </div>
    </section>
  );
}
