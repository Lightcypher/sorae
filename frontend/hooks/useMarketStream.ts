import { useEffect, useState } from "react";

export function useMarketStream(symbol: string) {
  const [price, setPrice] = useState(100);

  useEffect(() => {
    const interval = setInterval(() => {
      setPrice(prev => {
        const change = (Math.random() - 0.5) * 2;
        return Math.max(1, prev + change);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [symbol]);

  return price;
}
