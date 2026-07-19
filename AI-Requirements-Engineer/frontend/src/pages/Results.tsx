import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Download, RotateCcw } from "lucide-react";
import toast from "react-hot-toast";
import MarkdownCard from "../components/MarkdownCard";
import CopyButton from "../components/CopyButton";
import type { AppState } from "../types/project";

interface ResultsPageProps {
  state: AppState;
  onReset: () => void;
}

/** Split full markdown on `# ` top-level headings into {title, content} cards */
function splitMarkdown(md: string): { title: string; content: string }[] {
  const parts = md.split(/(?=^# )/m).filter(Boolean);
  return parts.map((part) => {
    const firstNewline = part.indexOf("\n");
    const title = firstNewline > -1 ? part.slice(2, firstNewline).trim() : part.slice(2).trim();
    const content = firstNewline > -1 ? part.slice(firstNewline + 1).trim() : "";
    return { title, content };
  });
}

function downloadMarkdown(md: string, name: string) {
  const blob = new Blob([md], { type: "text/markdown" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name.replace(/\s+/g, "-").toLowerCase()}-requirements.md`;
  a.click();
  URL.revokeObjectURL(url);
}

export default function Results({ state, onReset }: ResultsPageProps) {
  const navigate = useNavigate();
  const topRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [state.documentation]);

  if (!state.documentation) {
    return (
      <section className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 pt-20">
        <p className="text-gray-400">No documentation yet. Complete the discovery session first.</p>
        <button
          onClick={() => navigate("/project")}
          className="rounded-xl bg-blue-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-400"
        >
          Start Over
        </button>
      </section>
    );
  }

  const cards = splitMarkdown(state.documentation);

  return (
    <section ref={topRef} className="min-h-screen px-6 pb-16 pt-28">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-10 text-center">
          <span className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
            ✓ Documentation Generated
          </span>
          <h1 className="text-3xl font-extrabold text-gray-100 md:text-4xl">
            {state.projectName}
          </h1>
          <p className="mt-2 text-gray-400">
            {cards.length} sections generated •{" "}
            {state.documentation.length.toLocaleString()} characters
          </p>
        </div>

        {/* Action bar */}
        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">
          <CopyButton
            text={state.documentation}
            label="Copy All"
            className="!px-4 !py-2 !text-sm"
          />
          <button
            onClick={() => {
              downloadMarkdown(state.documentation, state.projectName);
              toast.success("Markdown file downloaded!");
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-gray-300 transition-all hover:border-blue-500/50 hover:bg-slate-700 hover:text-gray-100"
          >
            <Download size={14} />
            Download .md
          </button>
          <button
            onClick={() => {
              onReset();
              navigate("/project");
            }}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-gray-300 transition-all hover:border-slate-600 hover:bg-slate-700 hover:text-gray-100"
          >
            <RotateCcw size={14} />
            New Project
          </button>
        </div>

        {/* Markdown cards */}
        <div className="flex flex-col gap-8">
          {cards.map(({ title, content }, i) => (
            <MarkdownCard key={title} title={title} content={content} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
