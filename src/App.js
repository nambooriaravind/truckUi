import TripForm from "./components/TripForm";
import TripList from "./components/TripList";
import { useState } from "react";

function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);

  const onTripSaved = () => {
    setRefreshFlag(!refreshFlag); // toggle to refresh list
  };

  return (
    <>
      <TripForm onTripSaved={onTripSaved} />
      <TripList refreshFlag={refreshFlag} />
    </>
  );
}

export default App;
