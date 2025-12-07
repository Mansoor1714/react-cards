import React, { useState } from "react";
import data from "./data";
import Tours from "./component/Tours";
import"./App.css";

const App = () => {
  const [tours, setTours] = useState(data);

  function removeTour(id) {
    const newTour = tours.filter((tour) => tour.id !== id);
    setTours(newTour);
  }

  // Refresh function
  function refreshHandler() {
    setTours(data);
  }

  if (tours.length === 0) {
    return (
      <div className="refresh">
        <h2>NO TOUR LEFT</h2>
        <button onClick={refreshHandler}>Refresh</button>
      </div>
    );
  }

  return (
    <div>
      <Tours tours={tours} removeTour={removeTour} />
    </div>
  );
};

export default App;
