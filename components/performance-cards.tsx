"use client";

import React from "react";
import { STATS } from "../lib/mock-data";

const cards = [
  {
    label: "Net PnL",
    value: STATS.netPnl,
    format: (v: number) => (v >= 0 ? `+$${v.toLocaleString("en-US", { minimumFractionDigits: 2 })}` : `-$${Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: 2 })}`),
    positive: STATS.netPnl >= 0,
  },
  {
    label: "Win Rate (%)",
    value: STATS.winRate,
    format: (v: number) => `${v.toFixed(1)}%`,
    positive: STATS.winRate >= 50,
  },
  {
    label: "Total Volume",
    value: STATS.totalVolume,
    format: (v: number) => `$${v.toLocaleString("en-US", { maximumFractionDigits: 0 })}`,
    positive: true,
  },
  {
    label: "Total Fees",
    value: STATS.totalFees,
    format: (v: number) => `$${v.toLocaleString("en-US", { minimumFractionDigits: 2 })}`,
    positive: false,
  },
];

export function PerformanceCards() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="rounded-lg border border-border bg-card p-5 shadow-sm"
        >
          <p className="text-sm font-medium text-muted-foreground">{card.label}</p>
          <p
            className={`mt-1 text-2xl font-bold tabular-nums ${
              card.positive ? "text-solana" : "text-red-400"
            }`}
          >
            {card.format(card.value)}
          </p>
        </div>
      ))}
    </div>
  );
}
