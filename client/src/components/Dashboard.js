// import React, { useEffect, useState } from "react";
// import { Card, ProgressBar, Spinner, Alert } from "react-bootstrap";
// import axios from "axios";
// import { Line } from "react-chartjs-2";
// import {
//   Chart as ChartJS,
//   LineElement,
//   BarElement,
//   CategoryScale,
//   LinearScale,
//   PointElement,
//   Tooltip,
//   Legend,
// } from "chart.js";
// ChartJS.register(LineElement,BarElement,CategoryScale, LinearScale, PointElement, Tooltip, Legend);

// function Dashboard() {
//   const [data, setData] = useState(null);
//   const [history, setHistory] = useState([]); // for chart
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

//   useEffect(() => {
//     const fetchData = () => {
//       axios
//         .get(`${API_URL}/api/battery/latest`)
//         .then((res) => {
//           setData(res.data.data);
//           setHistory((prev) => [...prev.slice(-19), res.data.data]); // keep last 20 samples
//           setLoading(false);
//           setError("");
//         })
//         .catch((err) => {
//           console.error(err);
//           setError("Failed to fetch battery data");
//           setLoading(false);
//         });
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 5000); // Refresh every 5s
//     return () => clearInterval(interval);
//   }, [API_URL]);

//   if (loading)
//     return (
//       <div className="text-center mt-5">
//         <Spinner animation="border" /> Loading battery data...
//       </div>
//     );

//   if (error) return <Alert variant="danger">{error}</Alert>;

//   // Chart Data
//   const chartData = {
//     labels: history.map((_, i) => i + 1),
//     datasets: [
//       {
//         label: "Voltage (V)",
//         data: history.map((d) => d.voltage),
//         borderColor: "blue",
//         fill: false,
//       },
//       {
//         label: "Current (A)",
//         data: history.map((d) => d.current),
//         borderColor: "green",
//         fill: false,
//       },
//       {
//         label: "Temperature (°C)",
//         data: history.map((d) => d.temperature),
//         borderColor: "red",
//         fill: false,
//       },
//     ],
//   };

//   // Chart Options
//   const chartOptions = {
//     responsive: true,
//     plugins: {
//       legend: { position: "top" },
//       tooltip: { mode: "index", intersect: false },
//     },
//     interaction: {
//       mode: "nearest",
//       axis: "x",
//       intersect: false,
//     },
//     scales: {
//       y: {
//         title: { display: true, text: "Values" },
//       },
//       x: {
//         title: { display: true, text: "Time (samples)" },
//       },
//     },
//   };

//   return (
//     <div className="container mt-5">
//       <h2>📊 Dashboard</h2>

//       {!data ? (
//         <Alert variant="warning">No battery data available yet.</Alert>
//       ) : (
//         <>
//           {/* Top Widgets */}
//           <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 mt-3">
//             {/* SoC */}
//             <div className="col">
//               <Card
//                 className={`p-3 text-center shadow-sm ${
//                   data.soc < 20 ? "bg-warning text-dark" : ""
//                 }`}
//               >
//                 <h5>🔋 SoC</h5>
//                 <ProgressBar
//                   now={data.soc}
//                   label={`${data.soc}%`}
//                   variant={data.soc < 20 ? "danger" : "success"}
//                 />
//               </Card>
//             </div>

//             {/* SoH */}
//             <div className="col">
//               <Card
//                 className={`p-3 text-center shadow-sm ${
//                   data.soh < 70 ? "bg-danger text-white" : ""
//                 }`}
//               >
//                 <h5>⚡ SoH</h5>
//                 <ProgressBar
//                   now={data.soh}
//                   label={`${data.soh}%`}
//                   variant={data.soh < 70 ? "danger" : "success"}
//                 />
//               </Card>
//             </div>

//             {/* Temperature */}
//             <div className="col">
//               <Card
//                 className={`p-3 text-center shadow-sm ${
//                   data.temperature > 50 ? "bg-danger text-white" : ""
//                 }`}
//               >
//                 <h5>🌡️ Temperature</h5>
//                 <span className="fw-bold">{data.temperature}°C</span>
//               </Card>
//             </div>

//             {/* Voltage & Current */}
//             <div className="col">
//               <Card
//                 className={`p-3 text-center shadow-sm ${
//                   data.voltage > 4.2 ? "bg-warning text-dark" : ""
//                 }`}
//               >
//                 <h5>🔌 Voltage & Current</h5>
//                 <span>Voltage: {data.voltage}V</span>
//                 <br />
//                 <span>Current: {data.current}A</span>
//               </Card>
//             </div>
//           </div>

//           {/* Graph Section */}
//           <div style={{ height: "500px", width: "100%" }}>
//             <h4>📈 Real-time Trends</h4>
//             <Line
//             data={chartData}
//             options={{ ...chartOptions, maintainAspectRatio: false }}
//             />
//             </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default Dashboard;

import React, { useEffect, useState } from "react";
import { Card, ProgressBar, Spinner, Alert } from "react-bootstrap";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

function Dashboard() {
  const [data, setData] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

  useEffect(() => {
    const fetchData = () => {
      axios
        .get(`${API_URL}/api/battery/latest`)
        .then((res) => {
          setData(res.data.data);
          setHistory((prev) => [...prev.slice(-19), res.data.data]);
          setLoading(false);
          setError("");
        })
        .catch((err) => {
          console.error(err);
          setError("Failed to fetch battery data");
          setLoading(false);
        });
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, [API_URL]);

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading battery data...
      </div>
    );

  if (error) return <Alert variant="danger">{error}</Alert>;

  // Common chart options
  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      tooltip: { mode: "index", intersect: false },
    },
    scales: {
      y: { title: { display: true, text: "Value" } },
      x: { title: { display: true, text: "Time (samples)" } },
    },
  };

  // Separate chart datasets
  const socChart = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "State of Charge (SoC) %",
        data: history.map((d) => d.soc),
        borderColor: "blue",
        backgroundColor: "rgba(0, 0, 255, 0.1)",
        fill: true,
      },
    ],
  };

  const sohChart = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "State of Health (SoH) %",
        data: history.map((d) => d.soh),
        borderColor: "green",
        backgroundColor: "rgba(0, 255, 0, 0.1)",
        fill: true,
      },
    ],
  };

  const voltageChart = {
    labels: history.map((_, i) => i + 1),
    datasets: [
      {
        label: "Voltage (V)",
        data: history.map((d) => d.voltage),
        borderColor: "orange",
        backgroundColor: "rgba(255, 165, 0, 0.1)",
        fill: true,
      },
    ],
  };

  return (
    <div className="container mt-5">
      <h2>📊 Dashboard</h2>

      {!data ? (
        <Alert variant="warning">No battery data available yet.</Alert>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-3 mt-3">
            {/* SoC */}
            <div className="col">
              <Card
                className={`p-3 text-center shadow-sm ${
                  data.soc < 20 ? "bg-warning text-dark" : ""
                }`}
              >
                <h5>🔋 SoC</h5>
                <ProgressBar
                  now={data.soc}
                  label={`${data.soc}%`}
                  variant={data.soc < 20 ? "danger" : "success"}
                />
              </Card>
            </div>

            {/* SoH */}
            <div className="col">
              <Card
                className={`p-3 text-center shadow-sm ${
                  data.soh < 70 ? "bg-danger text-white" : ""
                }`}
              >
                <h5>⚡ SoH</h5>
                <ProgressBar
                  now={data.soh}
                  label={`${data.soh}%`}
                  variant={data.soh < 70 ? "danger" : "success"}
                />
              </Card>
            </div>

            {/* Temperature */}
            <div className="col">
              <Card
                className={`p-3 text-center shadow-sm ${
                  data.temperature > 50 ? "bg-danger text-white" : ""
                }`}
              >
                <h5>🌡️ Temperature</h5>
                <span className="fw-bold">{data.temperature}°C</span>
              </Card>
            </div>

            {/* Voltage & Current */}
            <div className="col">
              <Card
                className={`p-3 text-center shadow-sm ${
                  data.voltage > 4.2 ? "bg-warning text-dark" : ""
                }`}
              >
                <h5>🔌 Voltage & Current</h5>
                <span>Voltage: {data.voltage}V</span>
                <br />
                <span>Current: {data.current}A</span>
              </Card>
            </div>
          </div>

          {/* Separate Graphs Section */}
          <div className="mt-5">
            <h4>📈 Real-time Trends</h4>

            <div className="mb-4" style={{ height: "300px" }}>
              <h6>SoC Trend</h6>
              <Line data={socChart} options={chartOptions} />
            </div>

            <div className="mb-4" style={{ height: "300px" }}>
              <h6>SoH Trend</h6>
              <Line data={sohChart} options={chartOptions} />
            </div>

            <div className="mb-4" style={{ height: "300px" }}>
              <h6>Voltage Trend</h6>
              <Line data={voltageChart} options={chartOptions} />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
