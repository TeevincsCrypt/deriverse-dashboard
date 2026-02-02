"use client";

import React from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { STATS } from "../lib/mock-data";

const SOLANA_GREEN = "#00FFA3";
const SHORT_COLOR = "#a78bfa";

const pieData = [
  { name: "Long", value: STATS.longCount, color: SOLANA_GREEN },
  { name: "Short", value: STATS.shortCount, color: SHORT_COLOR },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-3">Long / Short Ratio</h3>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                paddingAngle={2}
                dataKey="value"
                nameKey="name"
              >
                {pieData.map((entry, i) => (
                  <Cell key={entry.name} fill={entry.color} stroke="hsl(var(--card))" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "6px",
                }}
                formatter={(value: number, name: string) => [
                  `${value} trades (${STATS.totalTrades ? ((value / STATS.totalTrades) * 100).toFixed(1) : 0}%)`,
                  name,
                ]}
              />
              <Legend
                formatter={(value) => <span className="text-foreground text-sm">{value}</span>}
                wrapperStyle={{ fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <h3 className="text-base font-semibold text-foreground">Profit Factor</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Gross profit / gross loss</p>
        <p className="mt-3 text-2xl font-bold tabular-nums text-solana">
          {STATS.profitFactor.toFixed(2)}x
        </p>
      </div>

      <div className="rounded-lg border border-border bg-card p-5 shadow-sm">
        <h3 className="text-base font-semibold text-foreground">Avg Trade Duration</h3>
        <p className="text-xs text-muted-foreground mt-0.5">Average hold time per trade</p>
        <p className="mt-3 text-2xl font-bold tabular-nums text-foreground">
          {STATS.avgDurationMinutes} min
        </p>
      </div>
    </div>
  );
}
