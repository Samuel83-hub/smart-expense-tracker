// src/components/Charts/PredictionChart.jsx
import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const PredictionChart = ({ data }) => {
  const avg = data.length ? data.reduce((a, b) => a + b.amount, 0) / data.length : 0;
  const prediction = avg * 1.1; // static 10% projected growth

  const chartData = [
    { name: "Current Avg", value: avg },
    { name: "Next Month (Predicted)", value: prediction },
  ];

  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="value" fill="#1976d2" />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default PredictionChart;
