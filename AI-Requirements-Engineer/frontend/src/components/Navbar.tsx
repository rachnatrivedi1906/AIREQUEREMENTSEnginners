import { Link, useLocation } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

const steps = [
  { label: "Home", path: "/" },
  { label: "Project", path: "/project" },
  { label: "Discovery", path: "/discovery" },
  { label: "Results", path: "/results" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <BrainCircuit
            size={28}
            className="text-blue-500 transition-transform duration-300 group-hover:scale-110"
          />
          <span className="text-lg font-bold tracking-tight text-gray-100">
            AI<span className="text-blue-500">Req</span>Engineer
          </span>
        </Link>

        {/* Step indicators */}
        <div className="hidden md:flex items-center gap-1">
          {steps.map((step, i) => {
            const isActive = pathname === step.path;
            return (
              <Link
                key={step.path}
                to={step.path}
                className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-500/20 text-blue-400"
                    : "text-gray-400 hover:text-gray-200 hover:bg-slate-800"
                }`}
              >
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                    isActive
                      ? "bg-blue-500 text-white"
                      : "bg-slate-700 text-gray-400"
                  }`}
                >
                  {i + 1}
                </span>
                {step.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
