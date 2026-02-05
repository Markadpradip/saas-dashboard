import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement } from "chart.js";

ChartJS.register(ArcElement);

export default function PieChart() {
  const data = {
    labels: ["Active", "Inactive", "Pending"],
    datasets: [
      {
        data: [45, 30, 25],
        backgroundColor: ["#6c7cff", "#f87171", "#34d399"],
        hoverOffset: 6,
      },
    ],
  };

  return <Pie data={data} />;
}
