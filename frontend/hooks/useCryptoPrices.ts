"use client";

import { useEffect, useRef, useState } from "react";
import { COINS } from "~~/lib/coins";

type CoinPrice = {
  usd: number;
};

type PriceMap = Record<string, CoinPrice>;

type PriceState = {
  data: PriceMap | null;
  loading: boolean;
  change: Record<string, number>;
};

export const useCryptoPrices = () => {
  const [state, setState] = useState<PriceState>({
    data: null,
    loading: true,
    change: {},
  });

  const prevRef = useRef<PriceMap | null>(null);

  const fetchPrices = async () => {
    try {
      const ids = COINS.join(",");

      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=usd`);

      const json: PriceMap = await res.json();

      const prev = prevRef.current;

      const change: Record<string, number> = {};

      for (const coin of COINS) {
        const current = json?.[coin]?.usd ?? 0;
        const previous = prev?.[coin]?.usd ?? current;

        const diff = current - previous;
        change[coin] = Number(diff.toFixed(4));
      }

      setState({
        data: json,
        loading: false,
        change,
      });

      prevRef.current = json;
    } catch (err) {
      console.error("Price fetch failed:", err);
    }
  };

  useEffect(() => {
    fetchPrices();

    // ⚡ live refresh (adjustable later to WebSocket)
    const interval = setInterval(fetchPrices, 5000);

    return () => clearInterval(interval);
  }, []);

  return state;
};
