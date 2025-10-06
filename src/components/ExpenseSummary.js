import React from "react";

export default function ExpenseSummary({ total, count }) {
  const totalStr = Number(total).toLocaleString(undefined, {
    style: "currency",
    currency: "INR",
  });
  return (
    <div className="summary">
      <div className="summary-left">
        Total: <strong>{totalStr}</strong>
      </div>
      <div className="summary-right">{count} item(s)</div>
    </div>
  );
}
