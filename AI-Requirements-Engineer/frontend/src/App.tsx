import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Project from "./pages/Project";
import Discovery from "./pages/Discovery";
import Results from "./pages/Results";

import type { AppState } from "./types/project";

const STORAGE_KEY = "ai-req-engineer-state";

const defaultState: AppState = {
  projectName: "",
  description: "",
  questions: [],
  answers: [],
  documentation: "",
};

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return defaultState;
}

export default function App() {
  const [state, setState] = useState<AppState>(loadState);

  // Persist state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const handleReset = () => {
    setState(defaultState);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col bg-slate-950 text-gray-100">
        <Navbar />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/project"
              element={<Project state={state} setState={setState} />}
            />
            <Route
              path="/discovery"
              element={<Discovery state={state} setState={setState} />}
            />
            <Route
              path="/results"
              element={<Results state={state} onReset={handleReset} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1e293b",
            color: "#f1f5f9",
            border: "1px solid #334155",
            borderRadius: "12px",
            fontSize: "14px",
          },
          success: {
            iconTheme: { primary: "#3b82f6", secondary: "#fff" },
          },
        }}
      />
    </BrowserRouter>
  );
}
