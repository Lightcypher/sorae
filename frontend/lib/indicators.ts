export function sma(prices: number[]) {
  return prices.reduce((a, b) => a + b, 0) / prices.length;
}

export function momentum(current: number, prev: number) {
  return ((current - prev) / prev) * 100;
}

export function volatility(prices: number[]) {
  const mean = sma(prices);
  const variance = prices.reduce((acc, p) => acc + Math.pow(p - mean, 2), 0) / prices.length;

  return Math.sqrt(variance);
}

export function rsi(closes: number[]) {
  let gains = 0;
  let losses = 0;

  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }

  const rs = gains / (losses || 1);
  return 100 - 100 / (1 + rs);
}
