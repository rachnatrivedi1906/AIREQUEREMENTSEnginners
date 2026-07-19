import { BrainCircuit, ExternalLink, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-8">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="flex items-center gap-2">
            <BrainCircuit size={20} className="text-blue-500" />
            <span className="text-sm font-semibold text-gray-300">
              AI Requirements Engineer
            </span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Zap size={12} className="text-blue-500" />
            <span>Powered by Ollama + llama3.2:latest</span>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span>Built with FastAPI + React + Vite</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 transition-colors hover:text-gray-300"
            >
              <ExternalLink size={14} />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
