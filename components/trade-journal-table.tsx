"use client";

import React from "react";
import { TRADES } from "../lib/mock-data";

export function TradeJournalTable() {
  const displayTrades = TRADES.slice(-50).reverse();

  return (
    <div id="journal" className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h3 className="text-base font-semibold text-foreground">Trading Journal</h3>
      <p className="text-xs text-muted-foreground mt-0.5">Recent trades (Solana chain data)</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="border-b border-border text-left text-muted-foreground">
              <th className="pb-3 pr-4 font-medium">Date</th>
              <th className="pb-3 pr-4 font-medium">Asset</th>
              <th className="pb-3 pr-4 font-medium">Type</th>
              <th className="pb-3 pr-4 font-medium text-right">PnL</th>
              <th className="pb-3 font-medium">Notes</th>
            </tr>
          </thead>
          <tbody>
            {displayTrades.map((trade) => (
              <tr key={trade.signature} className="border-b border-border/60 hover:bg-accent/50">
                <td className="py-2.5 pr-4 text-foreground">{trade.date}</td>
                <td className="py-2.5 pr-4 text-foreground font-mono">{trade.asset}</td>
                <td className="py-2.5 pr-4">
                  <span
                    className={
                      trade.type === "Long"
                        ? "text-solana font-medium"
                        : "text-purple-400 font-medium"
                    }
                  >
                    {trade.type}
                  </span>
                </td>
                <td
                  className={`py-2.5 pr-4 text-right font-medium tabular-nums ${
                    trade.pnl >= 0 ? "text-solana" : "text-red-400"
                  }`}
                >
                  {trade.pnl >= 0 ? "+" : ""}${trade.pnl.toLocaleString("en-US", { minimumFractionDigits: 2 })}
                </td>
                <td className="py-2.5 text-muted-foreground max-w-[200px] truncate" title={trade.notes}>
                  {trade.notes || "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
