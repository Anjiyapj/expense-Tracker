import React from "react";

export default function ExpenseItem({ expense, onDelete }) {
  // format date and amount
  const dateStr = new Date(expense.date).toLocaleDateString();
  const amountStr = Number(expense.amount).toLocaleString(undefined, {
    style: "currency",
    currency: "INR",
  });

  return (
    <li className="expense-item">
      <div className="left">
        <div className="desc">{expense.description}</div>
        <div className="meta">
          {expense.category} • {dateStr}
        </div>
      </div>
      <div className="right">
        <div className="amount">{amountStr}</div>
        <button className="delete" onClick={onDelete}>
          Delete
        </button>
      </div>
    </li>
  );
}
