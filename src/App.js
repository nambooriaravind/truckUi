import TripForm from "./components/TripForm";
import TripList from "./components/TripList";
import WeeklyReport from "./components/WeeklyReport";
import { useState } from "react";

function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const onTripSaved = () => {
    setRefreshFlag(!refreshFlag);
  };

  return (
    <>
      <TripForm
        onTripSaved={onTripSaved}
        onToggleReport={() => setShowReport(!showReport)}
      />

      {showReport && (
        <div style={{ marginTop: "10px", paddingLeft: "10px" }}>
          <WeeklyReport compact />
        </div>
      )}

      <TripList refreshFlag={refreshFlag} />
    </>
  );
}

export default App;
