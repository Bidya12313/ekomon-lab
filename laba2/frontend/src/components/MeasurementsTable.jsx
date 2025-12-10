import React, { useEffect, useState } from "react";
import { Table, Alert, Spinner, Badge, Button } from "react-bootstrap";
import apiService from "../services/api";

function MeasurementsTable() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAll, setShowAll] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchData();
  }, [showAll]);

  const fetchData = async () => {
    try {
      setLoading(true);

      const res = showAll
        ? await apiService.getMeasurements({ limit: 100 })
        : await apiService.getLatestMeasurements();

      setItems((res.data || []).slice(0, 20));
      setError(null);
    } catch (err) {
      setError("Помилка завантаження даних: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const badgeColor = (type, value) => {
    const levels = {
      "PM2.5": { warn: 25, danger: 75 },
      PM10: { warn: 50, danger: 150 },
    };

    const t = levels[type];
    if (!t) return "secondary";
    if (value > t.danger) return "danger";
    if (value > t.warn) return "warning";
    return "success";
  };

  if (loading)
    return (
      <div className="text-center p-3">
        <Spinner animation="border" variant="light" />
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  return (
    <div>
      <Button
        variant={showAll ? "outline-primary" : "primary"}
        size="sm"
        className="mb-3"
        onClick={() => setShowAll(!showAll)}
      >
        {showAll ? "Показати останні" : "Показати всі"}
      </Button>

      <Table bordered hover responsive variant="dark" className="table-dark">
        <thead>
          <tr>
            <th>Станція</th>
            <th>Час</th>
            <th>Показники</th>
            <th>Джерело</th>
          </tr>
        </thead>

        <tbody>
          {items.map((m, i) => (
            <tr key={m._id || i}>
              <td><code>{m.station_id}</code></td>
              <td>
                {new Date(m.measurement_time).toLocaleString("uk-UA")}
              </td>
              <td>
                {m.pollutants?.length ? (
                  m.pollutants.map((p, n) => (
                    <Badge
                      key={`${i}-${n}`}
                      bg={badgeColor(p.pollutant, p.value)}
                      className="me-1"
                    >
                      {p.pollutant}: {p.value} {p.unit}
                    </Badge>
                  ))
                ) : (
                  "—"
                )}
              </td>
              <td>{m.metadata?.source || "Невідоме"}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default MeasurementsTable;
