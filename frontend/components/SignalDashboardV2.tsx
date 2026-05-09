"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useSignalEngineV2 } from "~~/hooks/useSignalEngineV2";

const timeframes = ["5m", "30m", "1h", "2h", "4h"] as const;
const actions = ["ALL", "BUY", "SELL", "HOLD"] as const;

export function SignalDashboardV2() {
  const signals = useSignalEngineV2();

  const [filter, setFilter] = useState<(typeof actions)[number]>("ALL");
  const [tfFilter, setTfFilter] = useState<string>("ALL");

  const filtered = useMemo(() => {
    return signals.filter(s => {
      const actionMatch = filter === "ALL" || s.action === filter;
      const tfMatch = tfFilter === "ALL" || s.timeframe === tfFilter;
      return actionMatch && tfMatch;
    });
  }, [signals, filter, tfFilter]);

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl p-6">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <h2 className="text-xl font-semibold">Signal Intelligence Desk</h2>

        <div className="flex flex-wrap gap-2">
          {actions.map(a => (
            <button
              key={a}
              onClick={() => setFilter(a)}
              className={`px-3 py-1 rounded-lg text-xs border transition ${
                filter === a
                  ? "bg-blue-500/20 border-blue-400 text-blue-300"
                  : "bg-white/5 border-white/10 text-white/50"
              }`}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      {/* TIMEFRAME FILTER */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          onClick={() => setTfFilter("ALL")}
          className={`px-3 py-1 rounded-lg text-xs border ${
            tfFilter === "ALL"
              ? "bg-purple-500/20 border-purple-400 text-purple-300"
              : "bg-white/5 border-white/10 text-white/50"
          }`}
        >
          ALL TF
        </button>

        {timeframes.map(tf => (
          <button
            key={tf}
            onClick={() => setTfFilter(tf)}
            className={`px-3 py-1 rounded-lg text-xs border ${
              tfFilter === tf
                ? "bg-purple-500/20 border-purple-400 text-purple-300"
                : "bg-white/5 border-white/10 text-white/50"
            }`}
          >
            {tf}
          </button>
        ))}
      </div>

      {/* SIGNAL LIST */}
      <div className="space-y-3 max-h-[500px] overflow-auto pr-2">
        {filtered.map((s, i) => (
          <motion.div
            key={`${s.asset}-${s.timeframe}-${i}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10"
          >
            {/* LEFT */}
            <div>
              <p className="font-medium text-white">{s.asset}</p>

              <p className="text-xs text-white/40 mt-1">
                {s.timeframe} • {s.reason}
              </p>
            </div>

            {/* RIGHT */}
            <div className="text-right">
              <div
                className={`text-sm font-semibold ${
                  s.action === "BUY" ? "text-emerald-400" : s.action === "SELL" ? "text-red-400" : "text-yellow-400"
                }`}
              >
                {s.action}
              </div>

              {/* confidence heat bar */}
              <div className="w-24 h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-emerald-400"
                  style={{ width: `${s.confidence}%` }}
                />
              </div>

              <p className="text-xs text-white/40 mt-1">
                {s.confidence}% • score {s.score}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
