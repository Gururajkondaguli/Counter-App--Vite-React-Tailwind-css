import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="w-screen h-screen bg-slate-950 text-white overflow-x-hidden overflow-y-auto">

      {/* NAVBAR */}
      <nav className="w-full border-b border-slate-800 bg-slate-900/60 backdrop-blur sticky top-0">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4">
          <div className="flex items-center gap-3">
            <img src={viteLogo} className="h-8" />
            <h1 className="font-semibold text-xl">Vite + React + Tailwind</h1>
          </div>

          <a
            href="https://react.dev"
            target="_blank"
            className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 hover:bg-sky-500/30 transition"
          >
            <img src={reactLogo} className="h-5 w-5 animate-spin" style={{ animationDuration: "8s" }} />
            React Docs
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-6xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          Build Faster With  
          <span className="bg-gradient-to-r from-sky-400 to-violet-400 bg-clip-text text-transparent"> Vite, React & Tailwind</span>
        </h1>

        <p className="text-slate-300 max-w-2xl mx-auto mb-8 text-lg">
          Ultra-fast development environment powered by Vite, beautiful UI with Tailwind, and the power of React components — all in one place.
        </p>

        <div className="flex justify-center gap-4 mt-6">
          <a
            className="px-5 py-3 bg-sky-500 rounded-lg font-medium shadow-lg shadow-sky-500/30 hover:bg-sky-400 transition"
            href="https://vite.dev"
            target="_blank"
          >
            Learn Vite
          </a>
          <a
            className="px-5 py-3 border border-slate-600 rounded-lg font-medium hover:border-sky-400 hover:text-sky-300 transition"
            href="https://tailwindcss.com/docs/installation"
            target="_blank"
          >
            Tailwind Docs
          </a>
        </div>
      </header>

      {/* FEATURES */}
      <section className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-3 gap-8">
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 backdrop-blur shadow-xl">
          <h3 className="text-xl font-semibold mb-2">⚡ Instant HMR</h3>
          <p className="text-slate-400">See updates instantly without reloading the page.</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 backdrop-blur shadow-xl">
          <h3 className="text-xl font-semibold mb-2">🎨 Tailwind CSS</h3>
          <p className="text-slate-400">Design beautiful interfaces using utility-first classes.</p>
        </div>
        <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 backdrop-blur shadow-xl">
          <h3 className="text-xl font-semibold mb-2">⚛️ React Power</h3>
          <p className="text-slate-400">Dynamic UI with functional components & hooks.</p>
        </div>
      </section>

      {/* COUNTER SECTION */}
      <section className="bg-slate-900/70 border border-slate-700 rounded-2xl p-8 shadow-xl max-w-100xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-3">Interactive Counter</h2>
          <p className="text-slate-400 mb-6">
            This counter uses React state. Try increasing or resetting the value.
          </p>

          <div className="bg-slate-900/90 border border-slate-700 rounded-2xl p-8 shadow-xl text-7xl font-bold mb-6 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
            {count}
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setCount((c) => c - 1)}
              className="px-4 py-2 border border-slate-700 rounded-lg hover:border-sky-400 transition"
            >
              -1
            </button>

            <button
              onClick={() => setCount((c) => c + 1)}
              className="px-4 py-2 bg-sky-500 rounded-lg font-medium hover:bg-sky-400 transition"
            >
              +1
            </button>

            <button
              onClick={() => setCount(0)}
              className="px-4 py-2 border border-rose-500/40 rounded-lg hover:bg-rose-500/20 transition"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-700 rounded-2xl p-8 shadow-xl">
          <img src={reactLogo} className="h-32 w-32 mx-auto animate-spin mb-6" style={{ animationDuration: "12s" }} />
          <p className="text-slate-300 text-center">
            Edit <code className="bg-slate-800 px-1 py-0.5 rounded">src/App.jsx</code>  
            and save — Vite updates instantly using Hot Module Replacement.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800 mt-12 py-6 text-center text-slate-500 text-sm">
        Built with ❤️ using Vite, React, and Tailwind CSS.
      </footer>
    </div>
  );
}
