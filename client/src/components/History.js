import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line, Bar } from "react-chartjs-2";
import { Spinner, Alert } from "react-bootstrap";
import {
  Chart as ChartJS,
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

// ✅ Register chart components
ChartJS.register(
  BarElement,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);
function History() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

  useEffect(() => {
    axios
      .get(`${API_URL}/api/history/recent/30`)
      .then((res) => {
        setHistory(res.data);
        setLoading(false);
        setError("");
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to fetch battery history");
        setLoading(false);
      });
  }, [API_URL]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading History...
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  if (history.length === 0)
    return <p className="text-center mt-6">No history data available.</p>;

  // Prepare chart data
  const labels = history.map((h) =>
    new Date(h.timestamp).toLocaleTimeString()
  );
  const voltageData = history.map((h) => h.voltage);
  const sohData = history.map((h) => h.soh);
  const cyclesData = history.map((_, idx) => idx + 1);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">📊 Battery History</h2>

      {/* Voltage vs Time */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold mb-3">Voltage vs Time</h3>
        <div style={{ height: "250px" }}>
          <Line
            data={{
              labels,
              datasets: [
                {
                  label: "Voltage (V)",
                  data: voltageData,
                  borderColor: "blue",
                  backgroundColor: "rgba(0,0,255,0.1)",
                  fill: true,
                  tension: 0.2,
                },
              ],
            }}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </div>

      {/* SoH Degradation */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold mb-3">SoH Degradation</h3>
        <div style={{ height: "250px" }}>
          <Bar
            data={{
              labels,
              datasets: [
                {
                  label: "SoH (%)",
                  data: sohData,
                  backgroundColor: "orange",
                },
              ],
            }}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </div>

      {/* Cycle History */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h3 className="text-lg font-semibold mb-3">Charge/Discharge Cycles</h3>
        <div style={{ height: "250px" }}>
          <Bar
            data={{
              labels: cyclesData,
              datasets: [
                {
                  label: "Cycles",
                  data: cyclesData,
                  backgroundColor: "green",
                },
              ],
            }}
            options={{ maintainAspectRatio: false }}
          />
        </div>
      </div>

      {/* Export CSV */}
      <a
        href={`${API_URL}/api/history/export/csv`}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        ⬇️ Export CSV
      </a>
    </div>
  );
} 

export default History;
