import { useNavigate } from "react-router-dom";
import { ArrowRight, BrainCircuit, FileText, Zap } from "lucide-react";

const features = [
  {
    icon: BrainCircuit,
    title: "AI-Powered Discovery",
    desc: "Intelligent questions tailored to your project idea using local LLMs.",
  },
  {
    icon: FileText,
    title: "Full Documentation",
    desc: "BRD, SRS, user stories, schema, API, and architecture in one click.",
  },
  {
    icon: Zap,
    title: "100% Local",
    desc: "Runs entirely on your machine via Ollama. Your data never leaves.",
  },
];

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 py-24">
      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[600px] w-[600px] rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      {/* Badge */}
      <div className="animate-fade-in mb-6 flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-sm text-blue-400">
        <Zap size={14} />
        <span>Local AI • No API Keys Required</span>
      </div>

      {/* Heading */}
      <h1 className="animate-fade-in animation-delay-100 mb-4 max-w-4xl text-center text-5xl font-extrabold leading-tight tracking-tight text-gray-100 md:text-7xl">
        Turn Ideas Into{" "}
        <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
          Professional Docs
        </span>
      </h1>

      <p className="animate-fade-in animation-delay-200 mb-10 max-w-2xl text-center text-lg text-gray-400 md:text-xl">
        AI Requirements Engineer conducts a full discovery session and generates
        complete project documentation — BRD, SRS, user stories, and more —
        powered by local LLMs.
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate("/project")}
        className="animate-fade-in animation-delay-300 group flex items-center gap-2 rounded-xl bg-blue-500 px-8 py-4 text-lg font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:bg-blue-400 hover:shadow-blue-400/40 hover:scale-105"
      >
        Start Project
        <ArrowRight
          size={20}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </button>

      {/* Feature cards */}
      <div className="animate-fade-in animation-delay-500 mt-20 grid max-w-4xl gap-6 md:grid-cols-3">
        {features.map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-xl transition-all duration-300 hover:border-blue-500/40 hover:-translate-y-1"
          >
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
              <Icon size={20} />
            </div>
            <h3 className="mb-1 font-semibold text-gray-100">{title}</h3>
            <p className="text-sm text-gray-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
