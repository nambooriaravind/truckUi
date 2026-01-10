import { useState } from "react";
import { saveTrip } from "../api/tripApi";
import WeeklyReport from "./WeeklyReport";

function TripForm({ onTripSaved, onToggleReport, showReport }) {
  const [trip, setTrip] = useState({
    tripDate: "",
    sourceLocation: "",
    destinationLocation: "",
    materialCarried: "",
    notes: ""
  });

  const handleChange = (e) => {
    setTrip({
      ...trip,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try {
      await saveTrip(trip);
      alert("Trip saved successfully!");

      setTrip({
        tripDate: "",
        sourceLocation: "",
        destinationLocation: "",
        materialCarried: "",
        notes: ""
      });

      onTripSaved();
    } catch (error) {
      alert("Failed to save trip");
    }
  };

  return (
    <div className="container">
      <h2>🚚 Trip Entry</h2>

      <div className="grid">
        <div>
          <label>Trip Date</label>
          <input
            type="date"
            name="tripDate"
            value={trip.tripDate}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Material Carried</label>
          <input
            type="text"
            name="materialCarried"
            placeholder="Cement, Steel, etc."
            value={trip.materialCarried}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Source Location</label>
          <input
            type="text"
            name="sourceLocation"
            placeholder="From"
            value={trip.sourceLocation}
            onChange={handleChange}
          />
        </div>

        <div>
          <label>Destination Location</label>
          <input
            type="text"
            name="destinationLocation"
            placeholder="To"
            value={trip.destinationLocation}
            onChange={handleChange}
          />
        </div>
      </div>

      <label>Notes</label>
      <textarea
        name="notes"
        placeholder="Any additional notes"
        value={trip.notes}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Save Trip</button>

      {/* Weekly Report Button */}
      <div style={{ marginTop: "10px", textAlign: "center" }}>
        <button
          type="button"
          onClick={onToggleReport}
          style={{
            padding: "6px 12px",
            fontSize: "14px",
            width: "auto"
          }}
        >
          {showReport ? "Close Weekly Report" : "Weekly Report"}
        </button>
      </div>

      {/* Weekly Report Form */}
      {showReport && (
        <div style={{ marginTop: "10px" }}>
          <WeeklyReport compact />
        </div>
      )}
    </div>
  );
}

export default TripForm;
