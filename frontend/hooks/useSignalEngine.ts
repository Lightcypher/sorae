"use client";

import { useEffect, useState } from "react";
import { momentum, rsi, volatility } from "../lib/indicators";
import { useSignalHistory } from "./useSignalHistory";
import { COINS } from "~~/lib/coins";

type Signal = {
  asset: string;
  action: "BUY" | "SELL" | "HOLD";
  confidence: number;
  reason: string;
  timeframe: "5m" | "30m" | "1h" | "4h";
  price: number;
};

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function generateSignal(asset: string, history: number[]): Signal {
  const price = history[history.length - 1];
  const prev = history[history.length - 2] ?? price;

  const rsiVal = rsi(history);
  const mom = momentum(price, prev);
  const vol = volatility(history);

  let score = 0;

  // RSI logic
  if (rsiVal < 30) score += 35;
  if (rsiVal > 70) score -= 35;

  // Momentum logic
  score += mom * 1.5;

  // Volatility penalty
  score -= vol * 0.5;

  let action: Signal["action"] = "HOLD";

  if (score > 20) action = "BUY";
  else if (score < -20) action = "SELL";

  const confidence = clamp(50 + Math.abs(score));

  const timeframe = Math.abs(mom) > 4 ? "5m" : Math.abs(mom) > 2 ? "30m" : Math.abs(mom) > 1 ? "1h" : "4h";

  return {
    asset: asset.toUpperCase(),
    action,
    confidence: Math.round(confidence),
    timeframe,
    price,

    reason:
      action === "BUY"
        ? "Bullish momentum + RSI strength"
        : action === "SELL"
          ? "Bearish pressure + RSI weakness"
          : "Market equilibrium",
  };
}

export function useSignalEngine(prices?: Record<string, { usd: number }>) {
  const { pushSignal } = useSignalHistory();

  const [signals, setSignals] = useState<Signal[]>([]);
  const [historyMap, setHistoryMap] = useState<Record<string, number[]>>({});

  useEffect(() => {
    if (!prices) return;

    const nextHistoryMap = { ...historyMap };
    const generatedSignals: Signal[] = [];

    for (const coin of COINS) {
      const price = prices?.[coin]?.usd;

      if (!price) continue;

      const history = [...(nextHistoryMap[coin] || []), price].slice(-30);

      nextHistoryMap[coin] = history;

      if (history.length > 5) {
        const signal = generateSignal(coin, history);

        generatedSignals.push(signal);

        pushSignal({
          asset: signal.asset,
          action: signal.action,
          confidence: signal.confidence,
          timestamp: Date.now(),
        });
      }
    }

    setHistoryMap(nextHistoryMap);

    generatedSignals.sort((a, b) => b.confidence - a.confidence);

    setSignals(generatedSignals);
  }, [prices]);

  return signals;
}
