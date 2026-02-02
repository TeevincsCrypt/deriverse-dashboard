"use client";

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="p-4 bg-card rounded shadow">
        <h3 className="font-semibold text-lg">Account Balance</h3>
        <p className="text-2xl font-bold">$100,000</p>
      </div>
      <div className="p-4 bg-card rounded shadow">
        <h3 className="font-semibold text-lg">Open PnL</h3>
        <p className="text-2xl font-bold text-green-600">+$2,500</p>
      </div>
      <div className="p-4 bg-card rounded shadow">
        <h3 className="font-semibold text-lg">Total Trades</h3>
        <p className="text-2xl font-bold">42</p>
      </div>
    </div>
  );
}
