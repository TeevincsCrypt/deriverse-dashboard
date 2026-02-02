"use client";

import React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { CUMULATIVE_PNL_SERIES } from "../lib/mock-data";

const SOLANA_GREEN = "#00FFA3";

export function CumulativePnLChart() {
  return (
    <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
      <h3 className="text-base font-semibold text-foreground">Cumulative PnL</h3>
      <p className="text-xs text-muted-foreground mt-0.5">Equity curve (Solana chain data)</p>
      <div className="mt-4 h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={CUMULATIVE_PNL_SERIES} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.5} />
            <XAxis
              dataKey="date"
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              tickLine={{ stroke: "hsl(var(--border))" }}
              axisLine={{ stroke: "hsl(var(--border))" }}
            />
            <YAxis
              tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 11 }}
              tickLine={{ stroke: "hsl(var(--border))" }}
              axisLine={{ stroke: "hsl(var(--border))" }}
              tickFormatter={(v) => "$" + (v / 1000).toFixed(0) + "k"}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              formatter={(value: number) => [
                "$" + value.toLocaleString("en-US", { minimumFractionDigits: 2 }),
                "Cumulative PnL",
              ]}
              labelFormatter={(label) => "Date: " + label}
            />
            <Line
              type="monotone"
              dataKey="pnl"
              stroke={SOLANA_GREEN}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4, fill: SOLANA_GREEN, stroke: "hsl(var(--card))", strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
