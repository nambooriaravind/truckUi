import { useEffect, useState } from "react";
import { getAllTrips } from "../api/tripApi";
import ExpenseForm from "./ExpenseForm";
import { updateExpense } from "../api/tripApi";
import { deleteExpense } from "../api/tripApi";



function TripList({ refreshFlag }) {
const [openExpenseTripId, setOpenExpenseTripId] = useState(null);

  const [trips, setTrips] = useState([]);
  const [editingExpenseId, setEditingExpenseId] = useState(null);
  const [editedExpense, setEditedExpense] = useState({});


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



  useEffect(() => {
    loadTrips();
  }, [refreshFlag]);

  const loadTrips = async () => {
    try {
      const response = await getAllTrips();

      if (Array.isArray(response.data)) {
        setTrips(response.data);
      } else {
        setTrips([]);
      }
    } catch (error) {
      console.error("Error fetching trips", error);
    }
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
              borderRadius: "6px",
              padding: "12px",
              marginBottom: "20px"
            }}
          >
            {/* Trip Details */}
            <strong>{trip.tripDate}</strong>
            <p>
              {trip.sourceLocation} → {trip.destinationLocation}
            </p>
            <p>Material: {trip.materialCarried}</p>
            {trip.notes && <p>Notes: {trip.notes}</p>}

            {/* Toggle Add Expense Button */}
            <button
              style={{ marginTop: "10px" }}
              onClick={() =>
                setOpenExpenseTripId(
                  openExpenseTripId === trip.id ? null : trip.id
                )
              }
            >
              {openExpenseTripId === trip.id ? "Close Expense Form" : "Add Expense"}
            </button>

            {/* Expense Form (conditionally shown) */}
            {openExpenseTripId === trip.id && (
              <ExpenseForm
                tripId={trip.id}
                onExpenseSaved={() => {
                  loadTrips();
                  setOpenExpenseTripId(null); // close form after save
                }}
              />
            )}


            {/* Expense List */}
            <h4>Expenses</h4>

            {expenses.length === 0 ? (
              <p style={{ fontStyle: "italic" }}>
                No expenses added yet
              </p>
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
          {expenses.map(exp => (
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
                    <button className="small" onClick={saveEdit}>Save</button>
                  </td>
                </>
              ) : (
                <>
                  <td className="expense-type">{exp.expenseType}</td>
                  <td className="expense-amount">₹{exp.amount}</td>
                  <td className="expense-date">{exp.expenseDate}</td>
                  <td className="expense-notes">{exp.notes}</td>
            <td className="expense-actions">
              <button className="small" onClick={() => startEdit(exp)}>Edit</button>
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
