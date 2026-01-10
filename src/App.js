import TripForm from "./components/TripForm";
import TripList from "./components/TripList";
import { useState } from "react";
import Header from "./components/Header";


function App() {
  const [refreshFlag, setRefreshFlag] = useState(false);
  const [showReport, setShowReport] = useState(false);

  const onTripSaved = () => {
    setRefreshFlag(!refreshFlag);
  };

  return (


    <>
      <Header />
      <TripForm
        onTripSaved={onTripSaved}
        onToggleReport={() => setShowReport(!showReport)}
        showReport={showReport}
      />

      <TripList refreshFlag={refreshFlag} />
    </>

  );
}

export default App;
