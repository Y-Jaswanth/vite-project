
import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function LineChart() {
  const data = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Sales",
        data: [120, 20, 150, 300, 280, 400],
        borderWidth: 2,
        type: "line",
      },
    ],
  };

  const barData = {
    labels: ["A", "B", "C", "D", "E"],
    datasets: [
      {
        label: "Users",
        data: [10, 200, 15, 40, 35],
        backgroundColor: "rgba(0,123,255,0.6)",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
    },
  };

  return (
    <div>
      <h3>Line Chart</h3>
      {/* ✅ Wrapper controls the rendered size via your CSS */}
      <div className="chart-wrapper">
        <Line data={data} options={options} />
      </div>

      <div style={{ marginTop: "40px" }} />

      <h3>Bar Chart</h3>
      <div className="chart-wrapper">
        <Bar data={barData} options={options} />
      </div>
    </div>
  );
}

export default LineChart;
