import { useEffect, useState } from "react";
import {
  getAllTrips,
  updateExpense,
  deleteExpense,
  deleteTrip
} from "../api/tripApi";
import ExpenseForm from "./ExpenseForm";

function TripList({ refreshFlag }) {
  const [openExpenseTripId, setOpenExpenseTripId] = useState(null);
  const [trips, setTrips] = useState([]);
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [editedExpense, setEditedExpense] = useState({});

  useEffect(() => {
    loadTrips();
  }, [refreshFlag]);

  const loadTrips = async () => {
    try {
      const response = await getAllTrips();
      setTrips(Array.isArray(response.data) ? response.data : []);
    } catch (error) {
      console.error("Error fetching trips", error);
    }
  };

  // ---------- Trip ----------
  const removeTrip = async (id) => {
    if (!window.confirm("Delete this trip and all its expenses?")) return;
    await deleteTrip(id);
    loadTrips();
  };

  // ---------- Expense ----------
  const startEdit = (expense) => {
    setEditingExpenseId(expense.id);
    setEditedExpense({ ...expense });
  };

  const handleEditChange = (e) => {
    setEditedExpense({
      ...editedExpense,
      [e.target.name]: e.target.value
    });
  };

  const saveEdit = async () => {
    await updateExpense(editingExpenseId, editedExpense);
    setEditingExpenseId(null);
    loadTrips();
  };

  const removeExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;
    await deleteExpense(id);
    loadTrips();
  };

  return (
    <div className="container">
      <h2>📋 Trip List</h2>

      {trips.length === 0 && <p>No trips found</p>}

      {trips.map((trip) => {
        const expenses = trip.expenses || [];
        const totalAmount = expenses.reduce(
          (sum, exp) => sum + Number(exp.amount || 0),
          0
        );

        return (
          <div
            key={trip.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "12px",
              marginBottom: "20px"
            }}
          >
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>{trip.tripDate}</strong>
              <button
                className="small"
                style={{ background: "#e53935" }}
                onClick={() => removeTrip(trip.id)}
              >
                Delete Trip
              </button>
            </div>

            <p>
              {trip.sourceLocation} → {trip.destinationLocation}
            </p>
            <p>Material: {trip.materialCarried}</p>
            {trip.notes && <p>Notes: {trip.notes}</p>}

            {/* Add Expense */}
            <button
              className="small"
              onClick={() =>
                setOpenExpenseTripId(
                  openExpenseTripId === trip.id ? null : trip.id
                )
              }
            >
              {openExpenseTripId === trip.id ? "Close" : "Add Expense"}
            </button>

            {openExpenseTripId === trip.id && (
              <ExpenseForm
                tripId={trip.id}
                onExpenseSaved={() => {
                  loadTrips();
                  setOpenExpenseTripId(null);
                }}
              />
            )}

            <h4>Expenses</h4>

            {expenses.length === 0 ? (
              <p>No expenses yet</p>
            ) : (
              <>
                <table className="expense-table">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Notes</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((exp) => (
                      <tr key={exp.id}>
                        {editingExpenseId === exp.id ? (
                          <>
                            <td>
                              <select
                                name="expenseType"
                                value={editedExpense.expenseType}
                                onChange={handleEditChange}
                              >
                                <option value="FUEL">FUEL</option>
                                <option value="REPAIR">REPAIR</option>
                                <option value="TOLL">TOLL</option>
                                <option value="FOOD">FOOD</option>
                              </select>
                            </td>
                            <td>
                              <input
                                name="amount"
                                value={editedExpense.amount}
                                onChange={handleEditChange}
                              />
                            </td>
                            <td>
                              <input
                                type="date"
                                name="expenseDate"
                                value={editedExpense.expenseDate}
                                onChange={handleEditChange}
                              />
                            </td>
                            <td>
                              <input
                                name="notes"
                                value={editedExpense.notes}
                                onChange={handleEditChange}
                              />
                            </td>
                            <td>
                              <button className="small" onClick={saveEdit}>
                                Save
                              </button>
                            </td>
                          </>
                        ) : (
                          <>
                            <td>{exp.expenseType}</td>
                            <td>₹{exp.amount}</td>
                            <td>{exp.expenseDate}</td>
                            <td>{exp.notes}</td>
                            <td>
                              <button
                                className="small"
                                onClick={() => startEdit(exp)}
                              >
                                Edit
                              </button>
                              <button
                                className="small"
                                style={{ background: "#e53935", marginLeft: "6px" }}
                                onClick={() => removeExpense(exp.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>

                <p>
                  <strong>Total Expense: ₹{totalAmount}</strong>
                </p>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default TripList;
