type Timeframe = "5m" | "30m" | "1h" | "2h" | "4h";

export type SignalV2 = {
  asset: string;
  price: number;
  timeframe: Timeframe;
  action: "BUY" | "SELL" | "HOLD";
  confidence: number;
  score: number;
  reason: string;
  timestamp: number;
};

// ---------------- Indicators ----------------

const sma = (arr: number[]) => arr.reduce((a, b) => a + b, 0) / arr.length;

const momentum = (current: number, prev: number) => ((current - prev) / prev) * 100;

const volatility = (prices: number[]) => {
  const mean = sma(prices);
  return Math.sqrt(prices.reduce((acc, p) => acc + Math.pow(p - mean, 2), 0) / prices.length);
};

const rsi = (closes: number[]) => {
  let gains = 0;
  let losses = 0;

  for (let i = 1; i < closes.length; i++) {
    const diff = closes[i] - closes[i - 1];
    if (diff > 0) gains += diff;
    else losses += Math.abs(diff);
  }

  const rs = gains / (losses || 1);
  return 100 - 100 / (1 + rs);
};

// ---------------- Core Engine ----------------

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function getTimeframeBias(tf: Timeframe) {
  switch (tf) {
    case "5m":
      return 1.2;
    case "30m":
      return 1.0;
    case "1h":
      return 0.9;
    case "2h":
      return 0.8;
    case "4h":
      return 0.7;
  }
}

export function generateSignalV2(asset: string, price: number, history: number[], timeframe: Timeframe): SignalV2 {
  const prev = history[history.length - 2] ?? price;

  const rsiVal = rsi(history);
  const mom = momentum(price, prev);
  const vol = volatility(history);

  let score = 0;

  // RSI logic
  if (rsiVal < 30) score += 35;
  if (rsiVal > 70) score -= 35;

  // momentum
  score += mom * 1.8;

  // volatility penalty
  score -= vol * 0.6;

  // timeframe weighting (important upgrade)
  score *= getTimeframeBias(timeframe);

  let action: SignalV2["action"] = "HOLD";
  if (score > 25) action = "BUY";
  else if (score < -25) action = "SELL";

  const confidence = clamp(50 + Math.abs(score));

  const reason =
    action === "BUY"
      ? "Momentum + RSI oversold convergence detected"
      : action === "SELL"
        ? "Overheated conditions + bearish pressure"
        : "No strong directional edge";

  return {
    asset,
    price,
    timeframe,
    action,
    confidence: Math.round(confidence),
    score: Number(score.toFixed(2)),
    reason,
    timestamp: Date.now(),
  };
}
