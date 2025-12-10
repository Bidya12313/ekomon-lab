import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/Header";
import StationsCards from "./components/StationsCards";
import MeasurementsTable from "./components/MeasurementsTable";
import "./App.css";

function App() {
  return (
    <div className="App">
      <Header />

      <div className="container mt-4">
        <section id="stations">
          <h2>Станції моніторингу</h2>
          <StationsCards />
        </section>

        <section id="measurements" className="mt-5">
          <h2>Останні вимірювання</h2>
          <MeasurementsTable />
        </section>
      </div>
    </div>
  );
}

export default App;
