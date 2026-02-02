"use client";

export function TradeHistory() {
  const trades = [
    { date: "2024-06-01", symbol: "AAPL", pnl: 250, qty: 10 },
    { date: "2024-06-02", symbol: "TSLA", pnl: -150, qty: 5 },
    { date: "2024-06-03", symbol: "GOOG", pnl: 120, qty: 8 },
  ];

  return (
    <div className="bg-card rounded shadow p-4">
      <h3 className="font-semibold text-lg mb-2">Trade History</h3>
      <table className="min-w-full table-auto">
        <thead>
          <tr>
            <th className="px-2 py-1 text-left">Date</th>
            <th className="px-2 py-1 text-left">Symbol</th>
            <th className="px-2 py-1 text-left">Quantity</th>
            <th className="px-2 py-1 text-left">PnL</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade, idx) => (
            <tr key={idx}>
              <td className="px-2 py-1">{trade.date}</td>
              <td className="px-2 py-1">{trade.symbol}</td>
              <td className="px-2 py-1">{trade.qty}</td>
              <td
                className={`px-2 py-1 font-medium ${
                  trade.pnl >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                {trade.pnl >= 0 ? "+" : "-"}${Math.abs(trade.pnl)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
