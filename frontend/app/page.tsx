"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { SignalDashboardV2 } from "~~/components/SignalDashboardV2";
import { useCryptoPrices } from "~~/hooks/useCryptoPrices";
import { useSignalEngine } from "~~/hooks/useSignalEngine";

const coins = [
  {
    key: "bitcoin",
    symbol: "BTC",
    name: "Bitcoin",
    icon: "https://cryptologos.cc/logos/bitcoin-btc-logo.png",
  },
  {
    key: "ethereum",
    symbol: "ETH",
    name: "Ethereum",
    icon: "https://cryptologos.cc/logos/ethereum-eth-logo.png",
  },
  {
    key: "solana",
    symbol: "SOL",
    name: "Solana",
    icon: "https://cryptologos.cc/logos/solana-sol-logo.png",
  },
  {
    key: "binancecoin",
    symbol: "BNB",
    name: "BNB",
    icon: "https://cryptologos.cc/logos/bnb-bnb-logo.png",
  },
  {
    key: "ripple",
    symbol: "XRP",
    name: "XRP",
    icon: "https://cryptologos.cc/logos/xrp-xrp-logo.png",
  },
];

const timeframes = ["5m", "30m", "1h", "2h", "4h"];

const Home: NextPage = () => {
  const { address } = useAccount();

  const { data: prices, change } = useCryptoPrices();

  const signal = useSignalEngine();

  const activeSignal = Array.isArray(signal) ? signal[0] : signal;

  return (
    <div className="min-h-screen bg-[#030507] text-white relative overflow-hidden">
      {/* BACKGROUND */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.14),transparent_35%)]" />

        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="relative px-6 py-8 max-w-[1600px] mx-auto space-y-10">
        {/* HEADER */}
        <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-6">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-semibold tracking-tight"
            >
              Sorae
              <span className="text-blue-400"> Terminal</span>
            </motion.h1>

            <p className="text-sm text-white/45 mt-4 max-w-2xl leading-relaxed">
              Institutional-grade crypto intelligence infrastructure combining predictive AI systems, live market
              analysis, momentum detection, and quant-style signal generation.
            </p>
          </div>

          {/* WALLET */}
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-2xl px-5 py-4 min-w-[280px]"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Connected Wallet</p>

            <p className="mt-3 text-sm font-mono text-white/80 break-all">
              {address ? `${address.slice(0, 8)}...${address.slice(-6)}` : "Not connected"}
            </p>

            <div className="mt-4 flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-400">Network Synced</span>
            </div>
          </motion.div>
        </div>

        {/* MARKET FEED */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-semibold">Live Market Feed</h2>

            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              <p className="text-xs text-emerald-400">LIVE</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
            {coins.map((c, i) => {
              const key = c.key as keyof typeof change;

              const delta = change?.[key] ?? 0;

              return (
                <motion.div
                  key={c.key}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{
                    scale: 1.03,
                    y: -4,
                  }}
                  className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-2xl"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-500/10 to-purple-500/10" />

                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Image src={c.icon} alt={c.symbol} width={32} height={32} />

                        <div>
                          <p className="font-medium">{c.symbol}</p>
                          <p className="text-xs text-white/40">{c.name}</p>
                        </div>
                      </div>

                      <div
                        className={`text-xs px-2 py-1 rounded-full ${
                          delta > 0 ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
                        }`}
                      >
                        {delta > 0 ? "UP" : "DOWN"}
                      </div>
                    </div>

                    <h2 className="text-3xl font-semibold mt-6">${prices?.[key]?.usd ?? "--"}</h2>

                    <p className={`mt-2 text-sm ${delta > 0 ? "text-emerald-400" : "text-red-400"}`}>
                      {delta > 0 ? "↑" : "↓"} {delta}%
                    </p>

                    {/* TIMEFRAMES */}
                    <div className="flex gap-2 mt-5 flex-wrap">
                      {timeframes.map(tf => (
                        <div
                          key={tf}
                          className="px-2 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] text-white/50"
                        >
                          {tf}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SIGNAL ENGINE */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
          {/* MAIN SIGNAL */}
          <div className="xl:col-span-2 rounded-3xl border border-white/10 bg-white/[0.04] p-7 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold">Quant Signal Engine</h2>

              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-emerald-400">ANALYZING</span>
              </div>
            </div>

            {activeSignal ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/40 text-sm">Current Asset</p>

                    <h2 className="text-4xl font-semibold mt-2">{activeSignal.asset}</h2>
                  </div>

                  <div
                    className={`px-5 py-3 rounded-2xl text-lg font-semibold ${
                      activeSignal.action === "BUY"
                        ? "bg-emerald-500/10 text-emerald-400"
                        : activeSignal.action === "SELL"
                          ? "bg-red-500/10 text-red-400"
                          : "bg-yellow-500/10 text-yellow-400"
                    }`}
                  >
                    {activeSignal.action}
                  </div>
                </div>

                <p className="text-white/50 leading-relaxed">{activeSignal.reason}</p>

                <div className="grid grid-cols-3 gap-4">
                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/40">Confidence</p>

                    <h3 className="text-2xl font-semibold mt-2">{activeSignal.confidence}%</h3>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/40">Timeframe</p>

                    <h3 className="text-2xl font-semibold mt-2">{activeSignal.timeframe}</h3>
                  </div>

                  <div className="rounded-2xl bg-white/5 p-4">
                    <p className="text-xs text-white/40">Engine State</p>

                    <h3 className="text-2xl font-semibold mt-2 text-emerald-400">LIVE</h3>
                  </div>
                </div>
              </motion.div>
            ) : (
              <p className="text-white/40">Building live signal structure...</p>
            )}
          </div>

          {/* SIDE PANEL */}
          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl">
            <h2 className="text-xl font-semibold mb-6">Market Intelligence</h2>

            <div className="space-y-4 text-sm">
              <div className="p-4 rounded-2xl bg-white/5">
                <p className="text-emerald-400 font-medium">BTC Momentum</p>

                <p className="text-white/50 mt-2">Breakout continuation forming</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5">
                <p className="text-blue-400 font-medium">ETH Volatility</p>

                <p className="text-white/50 mt-2">Compression phase detected</p>
              </div>

              <div className="p-4 rounded-2xl bg-white/5">
                <p className="text-purple-400 font-medium">Stablecoin Flow</p>

                <p className="text-white/50 mt-2">Exchange inflows increasing</p>
              </div>
            </div>
          </div>
        </div>

        {/* SIGNAL DASHBOARD V2 */}
        <SignalDashboardV2 />
      </div>
    </div>
  );
};

export default Home;
