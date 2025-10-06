import React, { useState } from "react";

export default function AddExpense({ addExpense }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");

  const reset = () => {
    setDescription("");
    setAmount("");
    setCategory("Food");
    setDate(new Date().toISOString().slice(0, 10));
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim() || !amount) {
      setError("Please enter description and amount.");
      return;
    }
    const expense = {
      id: Date.now() + Math.random(), // simple unique id
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
    };
    addExpense(expense);
    reset();
  };

  return (
    <form className="add-expense" onSubmit={handleSubmit}>
      <input
        placeholder="Description (e.g., Groceries)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Amount"
        type="number"
        min="0"
        step="0.01"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Food</option>
        <option>Transport</option>
        <option>Entertainment</option>
        <option>Bills</option>
        <option>Other</option>
      </select>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <button type="submit">Add Expense</button>
      {error && <div className="error">{error}</div>}
    </form>
  );
}
