import { useEffect, useState } from "react";
import { getAllTrips } from "../api/tripApi";
import ExpenseForm from "./ExpenseForm";
import { updateExpense } from "../api/tripApi";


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
                <table width="100%" border="1" cellPadding="6">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Amount</th>
                      <th>Date</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expenses.map((exp) => (
                      <tr key={exp.id}>
                       <td>
                         {editingExpenseId === exp.id ? (
                           <select
                             name="expenseType"
                             value={editedExpense.expenseType}
                             onChange={handleEditChange}
                           >
                             <option value="FUEL">Fuel</option>
                             <option value="TOLL">Toll</option>
                             <option value="REPAIR">Repair</option>
                             <option value="FOOD">Food</option>
                             <option value="OTHER">Other</option>
                           </select>
                         ) : (
                           exp.expenseType
                         )}
                       </td>

                       <td>
                         {editingExpenseId === exp.id ? (
                           <input
                             type="number"
                             name="amount"
                             value={editedExpense.amount}
                             onChange={handleEditChange}
                           />
                         ) : (
                           exp.amount
                         )}
                       </td>

                       <td>
                         {editingExpenseId === exp.id ? (
                           <input
                             type="date"
                             name="expenseDate"
                             value={editedExpense.expenseDate}
                             onChange={handleEditChange}
                           />
                         ) : (
                           exp.expenseDate
                         )}
                       </td>

                       <td>
                         {editingExpenseId === exp.id ? (
                           <input
                             name="notes"
                             value={editedExpense.notes}
                             onChange={handleEditChange}
                           />
                         ) : (
                           exp.notes
                         )}
                       </td>

                       <td>
                         {editingExpenseId === exp.id ? (
                           <button onClick={saveEdit}>Save</button>
                         ) : (
                           <button onClick={() => startEdit(exp)}>Edit</button>
                         )}
                       </td>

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
