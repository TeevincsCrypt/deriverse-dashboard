/**
 * High-fidelity mock data structured like Solana blockchain / DEX data.
 * Signatures, timestamps, and asset pairs mimic on-chain style.
 */

export type TradeType = "Long" | "Short";

export interface Trade {
  signature: string;
  slot: number;
  timestamp: number; // unix ms
  date: string;
  asset: string;
  type: TradeType;
  pnl: number;
  volume: number;
  fee: number;
  durationMinutes: number;
  notes: string;
}

// Solana-style base58-ish signatures (shortened for display)
const SIG_PREFIX = "5";
function mockSignature(seed: number): string {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let s = SIG_PREFIX;
  for (let i = 0; i < 42; i++) {
    s += chars[(seed + i * 7) % chars.length];
  }
  return s;
}

const ASSETS = ["SOL/USDC", "SOL/USDT", "BONK/USDC", "JUP/USDC", "RAY/USDC", "mSOL/USDC"];
const NOTES_SAMPLES = [
  "Breakout above resistance",
  "Cut loss, reversal signal",
  "Scalp on funding",
  "Held through volatility",
  "Liquidation avoided",
  "TP hit",
  "",
  "",
  "",
];

function randomChoice<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const startDate = new Date("2025-01-01");
function dateAtDay(day: number): Date {
  const d = new Date(startDate);
  d.setDate(d.getDate() + day);
  return d;
}

export const TRADES: Trade[] = (() => {
  const out: Trade[] = [];
  let cumSlot = 280_000_000;
  let runningPnl = 0;
  for (let day = 0; day < 90; day++) {
    const tradesPerDay = Math.floor(Math.random() * 5) + 1;
    for (let t = 0; t < tradesPerDay; t++) {
      const win = Math.random() > 0.42;
      const pnl = win
        ? (Math.random() * 800 + 200) * (Math.random() > 0.5 ? 1 : -1)
        : -(Math.random() * 600 + 150);
      runningPnl += pnl;
      const vol = Math.random() * 50_000 + 5_000;
      const fee = vol * 0.0005;
      const duration = Math.floor(Math.random() * 180) + 15;
      const d = dateAtDay(day);
      d.setHours(8 + (t % 10), (t * 7) % 60, 0, 0);
      out.push({
        signature: mockSignature(day * 100 + t),
        slot: cumSlot++,
        timestamp: d.getTime(),
        date: d.toISOString().slice(0, 10),
        asset: randomChoice(ASSETS),
        type: Math.random() > 0.55 ? "Long" : "Short",
        pnl: Math.round(pnl * 100) / 100,
        volume: Math.round(vol * 100) / 100,
        fee: Math.round(fee * 100) / 100,
        durationMinutes: duration,
        notes: randomChoice(NOTES_SAMPLES),
      });
    }
  }
  return out.sort((a, b) => a.timestamp - b.timestamp);
})();

// Cumulative PnL series (by day) for main chart
export const CUMULATIVE_PNL_SERIES: { date: string; pnl: number; equity: number }[] = (() => {
  const byDate = new Map<string, number>();
  for (const t of TRADES) {
    byDate.set(t.date, (byDate.get(t.date) ?? 0) + t.pnl);
  }
  const sortedDates = Array.from(byDate.keys()).sort();
  let cumulative = 0;
  const initialEquity = 100_000;
  return sortedDates.map((date) => {
    cumulative += byDate.get(date) ?? 0;
    return { date, pnl: cumulative, equity: initialEquity + cumulative };
  });
})();

// Underwater drawdown: (peak - current) / peak, as negative %
export const DRAWDOWN_SERIES: { date: string; drawdown: number; equity: number }[] = (() => {
  let peak = 100_000;
  const out: { date: string; drawdown: number; equity: number }[] = [];
  for (const p of CUMULATIVE_PNL_SERIES) {
    if (p.equity > peak) peak = p.equity;
    const dd = peak === 0 ? 0 : ((peak - p.equity) / peak) * -100;
    out.push({ date: p.date, drawdown: Math.round(dd * 100) / 100, equity: p.equity });
  }
  return out;
})();

// Aggregate stats
export const STATS = (() => {
  const wins = TRADES.filter((t) => t.pnl > 0).length;
  const totalVolume = TRADES.reduce((s, t) => s + t.volume, 0);
  const totalFees = TRADES.reduce((s, t) => s + t.fee, 0);
  const netPnl = TRADES.reduce((s, t) => s + t.pnl, 0);
  const grossProfit = TRADES.filter((t) => t.pnl > 0).reduce((s, t) => s + t.pnl, 0);
  const grossLoss = Math.abs(TRADES.filter((t) => t.pnl < 0).reduce((s, t) => s + t.pnl, 0));
  const profitFactor = grossLoss === 0 ? 0 : grossProfit / grossLoss;
  const longCount = TRADES.filter((t) => t.type === "Long").length;
  const shortCount = TRADES.filter((t) => t.type === "Short").length;
  const avgDuration =
    TRADES.length === 0 ? 0 : TRADES.reduce((s, t) => s + t.durationMinutes, 0) / TRADES.length;

  return {
    netPnl,
    winRate: TRADES.length === 0 ? 0 : (wins / TRADES.length) * 100,
    totalVolume,
    totalFees,
    profitFactor,
    longCount,
    shortCount,
    avgDurationMinutes: Math.round(avgDuration),
    totalTrades: TRADES.length,
  };
})();
