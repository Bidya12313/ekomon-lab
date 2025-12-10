import React, { useEffect, useState } from "react";
import apiService from "../services/api";
import "./StationsCards.css";

function StationsCards() {
  const [stations, setStations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStations();
  }, []);

  const loadStations = async () => {
    try {
      const res = await apiService.getStations();
      setStations((res.data || []).slice(0, 15)); // 15 станцій
    } catch (err) {
      setError("Помилка завантаження станцій: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="loading-text">Завантаження...</p>;
  if (error) return <p className="error-text">{error}</p>;

  return (
    <div className="cards-grid">
      {stations.map((s, i) => (
        <div className="station-card" key={i}>
          <div className="card-header">
            <h3>{s.city_name}</h3>
            <span className={`status-tag ${s.status}`}>{s.status}</span>
          </div>

          <div className="card-body">
            <p><strong>ID:</strong> {s.station_id}</p>

            <p><strong>Назва:</strong> {s.station_name}</p>

            <p><strong>Координати:</strong><br />
              {s.location?.coordinates
                ? `${s.location.coordinates[1].toFixed(4)}, ${s.location.coordinates[0].toFixed(4)}`
                : "—"}
            </p>

            <p><strong>Параметри:</strong><br />
              {s.measured_parameters?.join(", ") || "—"}
            </p>

            <p><strong>Останнє вимірювання:</strong><br />
              {s.metadata?.last_measurement
                ? new Date(s.metadata.last_measurement).toLocaleString("uk-UA")
                : "Немає"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StationsCards;
