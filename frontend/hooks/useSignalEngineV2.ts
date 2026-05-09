"use client";

import { useEffect, useState } from "react";
import { useMarketStream } from "./useMarketStream";
import { SignalV2, generateSignalV2 } from "~~/lib/signalEngineV2";

const ASSETS = ["BTC", "ETH", "SOL", "BNB", "XRP", "ADA", "DOGE", "AVAX", "MATIC"];

const TIMEFRAMES = ["5m", "30m", "1h", "2h", "4h"] as const;

export function useSignalEngineV2() {
  const [signals, setSignals] = useState<SignalV2[]>([]);

  // simulate multi-asset streams
  const btc = useMarketStream("BTC");
  const eth = useMarketStream("ETH");
  const sol = useMarketStream("SOL");

  const priceMap: Record<string, number> = {
    BTC: btc,
    ETH: eth,
    SOL: sol,
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const newSignals: SignalV2[] = [];

      ASSETS.forEach(asset => {
        const price = priceMap[asset] ?? 100;

        const history = Array.from({ length: 20 }, () => price * (1 + (Math.random() - 0.5) * 0.02));

        TIMEFRAMES.forEach(tf => {
          const signal = generateSignalV2(asset, price, history, tf);
          newSignals.push(signal);
        });
      });

      // sort by strongest conviction first
      newSignals.sort((a, b) => b.score - a.score);

      setSignals(newSignals.slice(0, 30)); // top signals only
    }, 3000);

    return () => clearInterval(interval);
  }, [btc, eth, sol]);

  return signals;
}
