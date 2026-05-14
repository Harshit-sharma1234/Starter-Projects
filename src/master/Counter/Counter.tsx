import { useState, useCallback } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);
  const [history, setHistory] = useState<number[]>([0]);

  const updateCount = useCallback(
    (newCount: number) => {
      setCount(newCount);
      setHistory((prev) => [...prev.slice(-19), newCount]);
    },
    []
  );

  function increment() {
    updateCount(count + step);
  }

  function decrement() {
    updateCount(count - step);
  }

  function reset() {
    updateCount(0);
  }

  /* ── Determine the accent colour based on count value ── */
  const isPositive = count > 0;
  const isNegative = count < 0;
  const accentGradient = isNegative
    ? "from-rose-500 to-pink-500"
    : isPositive
    ? "from-emerald-500 to-teal-500"
    : "from-slate-400 to-slate-500";

  const accentShadow = isNegative
    ? "shadow-rose-500/20"
    : isPositive
    ? "shadow-emerald-500/20"
    : "shadow-slate-400/10";

  const accentRing = isNegative
    ? "ring-rose-500/30"
    : isPositive
    ? "ring-emerald-500/30"
    : "ring-slate-400/20";

  /* ── Mini sparkline from history ── */
  const renderSparkline = () => {
    if (history.length < 2) return null;
    const min = Math.min(...history);
    const max = Math.max(...history);
    const range = max - min || 1;
    const h = 32;
    const w = 160;
    const stepX = w / (history.length - 1);

    const points = history
      .map((v, i) => `${i * stepX},${h - ((v - min) / range) * (h - 4) - 2}`)
      .join(" ");

    return (
      <svg width={w} height={h} className="overflow-visible">
        <polyline
          points={points}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={isNegative ? "text-rose-400/60" : isPositive ? "text-emerald-400/60" : "text-slate-400/40"}
        />
        {/* Last dot */}
        {history.length > 0 && (() => {
          const lastX = (history.length - 1) * stepX;
          const lastY = h - ((history[history.length - 1] - min) / range) * (h - 4) - 2;
          return (
            <circle
              cx={lastX}
              cy={lastY}
              r="3"
              className={isNegative ? "fill-rose-400" : isPositive ? "fill-emerald-400" : "fill-slate-400"}
            />
          );
        })()}
      </svg>
    );
  };

  return (
    <div className="flex items-center justify-center py-8 font-[system-ui]">
      <div className="w-full max-w-sm">

        {/* ── Main Display Card ── */}
        <div className="relative bg-slate-800/90 backdrop-blur-xl rounded-3xl border border-white/[0.06] shadow-2xl overflow-hidden mb-4">
          {/* Ambient glow */}
          <div className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gradient-to-br ${accentGradient} opacity-[0.07] rounded-full blur-3xl transition-all duration-700`}></div>

          <div className="relative p-8 pb-6">
            {/* Label */}
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${accentGradient} ${accentShadow} shadow-lg`}></div>
                <span className="text-white/30 text-xs font-bold uppercase tracking-[0.15em]">Counter</span>
              </div>
              <span className="text-white/15 text-[10px] font-mono">{history.length} updates</span>
            </div>

            {/* Big number */}
            <div className="text-center mb-6">
              <span
                className={`text-8xl font-black tracking-tighter tabular-nums transition-all duration-300 bg-gradient-to-b ${accentGradient} bg-clip-text text-transparent`}
                style={{ lineHeight: 1 }}
              >
                {count}
              </span>
            </div>

            {/* Sparkline */}
            <div className="flex justify-center mb-6 opacity-60">
              {renderSparkline()}
            </div>

            {/* Step selector */}
            <div className="flex items-center justify-center gap-1.5 mb-2">
              <span className="text-white/20 text-[10px] font-bold uppercase tracking-widest mr-2">Step</span>
              {[1, 5, 10, 25].map((s) => (
                <button
                  key={s}
                  onClick={() => setStep(s)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200 ${
                    step === s
                      ? `bg-gradient-to-r ${accentGradient} text-white shadow-lg ${accentShadow}`
                      : "bg-white/[0.04] text-white/30 hover:bg-white/[0.08] hover:text-white/50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Action Buttons ── */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            onClick={decrement}
            className={`relative group bg-slate-800/70 backdrop-blur-sm rounded-2xl border border-white/[0.04] p-5 hover:border-rose-500/20 hover:bg-slate-800/90 active:scale-95 transition-all duration-200`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-rose-500/0 to-rose-500/0 group-hover:from-rose-500/[0.04] group-hover:to-transparent rounded-2xl transition-all duration-300"></div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="mx-auto text-white/40 group-hover:text-rose-400 transition-colors">
              <path d="M5 12h14" />
            </svg>
            <span className="block text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2 group-hover:text-rose-400/50 transition-colors">Minus</span>
          </button>

          <button
            onClick={reset}
            className="relative group bg-slate-800/70 backdrop-blur-sm rounded-2xl border border-white/[0.04] p-5 hover:border-white/[0.1] hover:bg-slate-800/90 active:scale-95 transition-all duration-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/0 group-hover:from-white/[0.02] group-hover:to-transparent rounded-2xl transition-all duration-300"></div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto text-white/40 group-hover:text-white/70 transition-colors">
              <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span className="block text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2 group-hover:text-white/40 transition-colors">Reset</span>
          </button>

          <button
            onClick={increment}
            className="relative group bg-slate-800/70 backdrop-blur-sm rounded-2xl border border-white/[0.04] p-5 hover:border-emerald-500/20 hover:bg-slate-800/90 active:scale-95 transition-all duration-200"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 to-emerald-500/0 group-hover:from-emerald-500/[0.04] group-hover:to-transparent rounded-2xl transition-all duration-300"></div>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="mx-auto text-white/40 group-hover:text-emerald-400 transition-colors">
              <path d="M5 12h14" />
              <path d="M12 5v14" />
            </svg>
            <span className="block text-white/20 text-[10px] font-bold uppercase tracking-widest mt-2 group-hover:text-emerald-400/50 transition-colors">Plus</span>
          </button>
        </div>

      </div>
    </div>
  );
}
