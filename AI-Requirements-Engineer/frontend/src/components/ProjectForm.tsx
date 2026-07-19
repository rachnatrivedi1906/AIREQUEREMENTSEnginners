import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Lightbulb } from "lucide-react";
import { api } from "../services/api";
import Loading from "./Loading";
import toast from "react-hot-toast";

interface ProjectFormProps {
  initialName?: string;
  initialDesc?: string;
  onSuccess: (projectName: string, description: string, questions: string[]) => void;
}

const MAX_DESC = 500;

export default function ProjectForm({
  initialName = "",
  initialDesc = "",
  onSuccess,
}: ProjectFormProps) {
  const [projectName, setProjectName] = useState(initialName);
  const [description, setDescription] = useState(initialDesc);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const resultRef = useRef<HTMLDivElement>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectName.trim() || !description.trim()) {
      toast.error("Please fill in both fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await api.generateQuestions({
        project_name: projectName.trim(),
        description: description.trim(),
      });
      onSuccess(projectName.trim(), description.trim(), res.data.questions);
      // navigate after state update
      setTimeout(() => navigate("/discovery"), 50);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to connect to backend.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-2xl">
      <div ref={resultRef} className="rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
            <Lightbulb size={20} />
          </div>
          <div>
            <h2 className="font-bold text-gray-100">Describe Your Project</h2>
            <p className="text-sm text-gray-400">
              We'll generate tailored discovery questions for you.
            </p>
          </div>
        </div>

        {loading ? (
          <Loading message="Thinking..." />
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Project Name */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-gray-300">
                Project Name
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="e.g. Food Delivery App"
                className="w-full rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-gray-100 placeholder-gray-500 outline-none ring-0 transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                disabled={loading}
              />
            </div>

            {/* Description */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-sm font-medium text-gray-300">
                  Description
                </label>
                <span
                  className={`text-xs ${
                    description.length > MAX_DESC * 0.9
                      ? "text-red-400"
                      : "text-gray-500"
                  }`}
                >
                  {description.length}/{MAX_DESC}
                </span>
              </div>
              <textarea
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value.slice(0, MAX_DESC))
                }
                placeholder="Briefly describe your software idea…"
                rows={4}
                className="w-full resize-none rounded-xl border border-slate-700 bg-slate-800 px-4 py-3 text-gray-100 placeholder-gray-500 outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !projectName.trim() || !description.trim()}
              className="group flex items-center justify-center gap-2 rounded-xl bg-blue-500 px-6 py-3.5 font-semibold text-white shadow-md shadow-blue-500/20 transition-all duration-200 hover:bg-blue-400 hover:shadow-blue-400/30 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Generate Questions
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
