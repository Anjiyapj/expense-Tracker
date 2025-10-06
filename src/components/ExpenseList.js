import React from "react";
import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, deleteExpense }) {
  if (!expenses || expenses.length === 0) {
    return <p className="empty">No expenses yet. Add one above.</p>;
  }

  return (
    <ul className="expense-list">
      {expenses.map((exp) => (
        <ExpenseItem
          key={exp.id}
          expense={exp}
          onDelete={() => deleteExpense(exp.id)}
        />
      ))}
    </ul>
  );
}
