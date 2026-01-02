import { useState } from "react";
import { addExpense } from "../api/tripApi";

function ExpenseForm({ tripId, onExpenseSaved }) {
  const [expense, setExpense] = useState({
    expenseType: "FUEL",
    amount: "",
    expenseDate: "",
    notes: ""
  });

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      await addExpense(tripId, expense);
      alert("Expense added");

      setExpense({
        expenseType: "FUEL",
        amount: "",
        expenseDate: "",
        notes: ""
      });

      if (onExpenseSaved) {
        onExpenseSaved();
      }
    } catch (error) {
      alert("Failed to add expense");
    }
  };

  return (
    <div style={{ marginTop: "10px", padding: "10px", borderTop: "1px solid #ddd" }}>
      <h4>Add Expense</h4>

      <select
        name="expenseType"
        value={expense.expenseType}
        onChange={handleChange}
      >
        <option value="FUEL">Fuel</option>
        <option value="TOLL">Toll</option>
        <option value="REPAIR">Repair</option>
        <option value="FOOD">Food</option>
        <option value="OTHER">Other</option>
      </select>

      <input
        type="number"
        name="amount"
        placeholder="Amount"
        value={expense.amount}
        onChange={handleChange}
      />

      <input
        type="date"
        name="expenseDate"
        value={expense.expenseDate}
        onChange={handleChange}
      />

      <input
        type="text"
        name="notes"
        placeholder="Notes"
        value={expense.notes}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Add Expense</button>
    </div>
  );
}

export default ExpenseForm;
