import React, { useEffect, useState } from "react";
import API from "../api";
import { Card, Alert, Spinner } from "react-bootstrap";

function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAlerts = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/alerts");
      setAlerts(res.data.alerts || []);
    } catch (err) {
      console.error("Error fetching alerts", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 5000); // auto refresh every 5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container mt-4">
      <h3>Battery Alerts</h3>
      {loading && <Spinner animation="border" />}
      
      {alerts.length === 0 ? (
        <Alert variant="success">✅ No active alerts</Alert>
      ) : (
        <Card className="p-3">
          {alerts.map((alert, idx) => (
            <Alert
              key={idx}
              variant={alert.includes("⚠️") || alert.includes("🔌") ? "danger" : "warning"}
              className="mb-2"
            >
              {alert}
            </Alert>
          ))}
        </Card>
      )}
    </div>
  );
}

export default Alerts;
