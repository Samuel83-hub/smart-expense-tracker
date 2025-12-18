// src/components/Charts/TrendChart.jsx
import React from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const TrendChart = ({ data }) => {
  const sorted = [...data].sort((a, b) => new Date(a.date) - new Date(b.date));
  const chartData = sorted.map(e => ({
    date: e.date ? new Date(e.date).toLocaleDateString("en-IN") : "No Date",
    amount: e.amount,
  }));

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="amount" stroke="#1976d2" strokeWidth={2} dot />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default TrendChart;
