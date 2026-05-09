"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const data = [
  { time: "00:00", value: 42100 },
  { time: "04:00", value: 42400 },
  { time: "08:00", value: 43100 },
  { time: "12:00", value: 42800 },
  { time: "16:00", value: 43800 },
  { time: "20:00", value: 44200 },
];

export function MarketChart() {
  return (
    <div className="h-[320px] w-full rounded-3xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-xl">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-white/40">BTC/USD</p>
          <h2 className="text-3xl font-semibold mt-1">$44,200</h2>
        </div>

        <div className="text-right">
          <p className="text-emerald-400 text-sm">+4.28%</p>
          <p className="text-xs text-white/40">24h Performance</p>
        </div>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.7} />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
            </linearGradient>
          </defs>

          <XAxis dataKey="time" stroke="rgba(255,255,255,0.3)" tickLine={false} axisLine={false} />

          <Tooltip />

          <Area type="monotone" dataKey="value" stroke="#3B82F6" fill="url(#color)" strokeWidth={3} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
