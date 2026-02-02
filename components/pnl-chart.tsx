"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { name: "Jan", pnl: 1200 },
  { name: "Feb", pnl: 2100 },
  { name: "Mar", pnl: 800 },
  { name: "Apr", pnl: 2600 },
  { name: "May", pnl: 1750 },
  { name: "Jun", pnl: 2900 },
];

export function PnLChart() {
  return (
    <div className="bg-card rounded shadow p-4">
      <h3 className="font-semibold text-lg mb-2">PnL Over Time</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorPnL" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#4aad52" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#4aad52" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="name" />
          <YAxis />
          <CartesianGrid strokeDasharray="3 3" />
          <Tooltip />
          <Area
            type="monotone"
            dataKey="pnl"
            stroke="#4aad52"
            fillOpacity={1}
            fill="url(#colorPnL)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
