import { useState } from "react";

export type Signal = {
  asset: string;
  action: "BUY" | "SELL" | "HOLD";
  confidence: number;
  timestamp: number;
};

export function useSignalHistory() {
  const [history, setHistory] = useState<Signal[]>([]);

  const pushSignal = (signal: Signal) => {
    setHistory(prev => [signal, ...prev].slice(0, 100));
  };

  return { history, pushSignal };
}
