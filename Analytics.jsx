// src/pages/Analytics.jsx
import React, { useMemo, useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Tabs,
  Tab,
} from "@mui/material";

import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell
} from "recharts";

import { useExpenses } from "../context/ExpenseContext";


// ------------------------------------------------------------
// Utility Functions
// ------------------------------------------------------------
const groupByMonth = (expenses) => {
  const map = {};
  expenses.forEach((e) => {
    const month = new Date(e.date).toLocaleString("en-IN", { month: "short" });
    map[month] = (map[month] || 0) + e.amount;
  });
  return Object.entries(map).map(([month, value]) => ({ month, value }));
};

const groupCategoryTrends = (expenses) => {
  const map = {};
  expenses.forEach((e) => {
    const month = new Date(e.date).toLocaleString("en-IN", { month: "short" });
    if (!map[month]) map[month] = {};
    map[month][e.category] = (map[month][e.category] || 0) + e.amount;
  });
  return Object.entries(map).map(([month, cats]) => ({ month, ...cats }));
};

const predictNext = (values) => {
  if (values.length < 2) return values.at(-1);
  const avg = values.reduce((a, b) => a + b, 0) / values.length;
  return avg * 1.15;
};


// ------------------------------------------------------------
// Main Component
// ------------------------------------------------------------
const Analytics = () => {
  const { expenses } = useExpenses();
  const [tab, setTab] = useState(0);

  const monthlyData = useMemo(() => groupByMonth(expenses), [expenses]);

  const income = 30000;

  const incomeVsExpense = monthlyData.map((m) => ({
    month: m.month,
    expense: m.value,
    income
  }));

  const highestFive = [...expenses]
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5)
    .map((e) => ({ name: e.category, amount: e.amount }));

  const categoryTrend = useMemo(
    () => groupCategoryTrends(expenses),
    [expenses]
  );

  const categoryHeat = (() => {
    const map = {};
    expenses.forEach((e) => {
      map[e.category] = (map[e.category] || 0) + 1;
    });
    return Object.entries(map).map(([category, count]) => ({
      category,
      count
    }));
  })();

  const pieColors = [
    "#ff6384",
    "#36a2eb",
    "#ffce56",
    "#4caf50",
    "#9c27b0",
    "#ff9800"
  ];

  // ML prediction datasets
  const nextValue = predictNext(monthlyData.map((x) => x.value));

  const predictedMonthlyData = [
    ...monthlyData,
    { month: "Next", value: nextValue }
  ];

  const predictedIncomeVsExpense = [
    ...incomeVsExpense,
    { month: "Next", income, expense: nextValue }
  ];

  const predictedHighestFive = highestFive.map((e) => ({
    ...e,
    amount: e.amount * 1.1
  }));

  const predictedCategoryTrend = categoryTrend.map((row) => {
    const newRow = { ...row };
    Object.keys(row).forEach((k) => {
      if (k !== "month") newRow[k] = row[k] * 1.1;
    });
    return newRow;
  });


  // ------------------------------------------------------------
  // Render UI
  // ------------------------------------------------------------
  return (
    <Box sx={{ p: 4 }}>
      <Typography
        variant="h4"
        fontWeight={700}
        sx={{ mb: 4, textAlign: "center" }}
      >
        Financial Analytics Dashboard
      </Typography>

      {/* Tabs */}
      <Tabs
        value={tab}
        onChange={(e, v) => setTab(v)}
        centered
        sx={{ mb: 4 }}
      >
        <Tab label="Past & Current Analytics" />
        <Tab label="ML Predictive Analytics" />
      </Tabs>


      {/* =====================================================
            TAB 1: CURRENT / PAST ANALYTICS
      ===================================================== */}
      {tab === 0 && (
        <Grid container spacing={4}>

          {/* 1. Monthly Expense Trend */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#0288d1"
                    strokeWidth={3}
                    dot={false}
                    isAnimationActive={true}
                    animationDuration={1200}
                  />
                </LineChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Monthly Expense Trend
              </Typography>
            </Paper>
          </Grid>


          {/* 2. Income vs Expense Trend */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={incomeVsExpense}>
                  <defs>
                    <linearGradient id="incomeColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4caf50" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#4caf50" stopOpacity={0} />
                    </linearGradient>

                    <linearGradient id="expenseColor" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f44336" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#f44336" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#4caf50"
                    fill="url(#incomeColor)"
                    strokeWidth={3}
                    isAnimationActive={true}
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#f44336"
                    fill="url(#expenseColor)"
                    strokeWidth={3}
                    isAnimationActive={true}
                  />
                </AreaChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Income vs Expense Trend
              </Typography>
            </Paper>
          </Grid>


          {/* 3. Top 5 Highest Expenses */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={highestFive} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />

                  <Bar
                    dataKey="amount"
                    fill="#7b1fa2"
                    barSize={30}
                    isAnimationActive={true}
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Top 5 Highest Expenses
              </Typography>
            </Paper>
          </Grid>


          {/* 4. Category Spending Trends */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={categoryTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  {Object.keys(categoryTrend[0] || {})
                    .filter((k) => k !== "month")
                    .map((cat, i) => (
                      <Area
                        key={cat}
                        type="monotone"
                        dataKey={cat}
                        stackId="1"
                        stroke={pieColors[i % pieColors.length]}
                        fill={pieColors[i % pieColors.length]}
                        fillOpacity={0.7}
                        isAnimationActive={true}
                      />
                    ))}
                </AreaChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Category Spending Trends Over Time
              </Typography>
            </Paper>
          </Grid>


          {/* 5. Category Spending Frequency (Donut) */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryHeat}
                    dataKey="count"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={85}
                    label
                    isAnimationActive={true}
                    animationDuration={1200}
                  >
                    {categoryHeat.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Category Spending Frequency
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}



      {/* =====================================================
            TAB 2: ML PREDICTION ANALYTICS
      ===================================================== */}
      {tab === 1 && (
        <Grid container spacing={4}>

          {/* ML - 1. Monthly Expense Prediction (Line) */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={predictedMonthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#0288d1"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                    isAnimationActive={true}
                    animationDuration={1200}
                  />
                </LineChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Predicted Monthly Expense Trend
              </Typography>
            </Paper>
          </Grid>


          {/* ML - 2. Income vs Expense Projection */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={predictedIncomeVsExpense}>
                  <defs>
                    <linearGradient id="incomeML" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4caf50" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#4caf50" stopOpacity={0} />
                    </linearGradient>

                    <linearGradient id="expenseML" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f44336" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#f44336" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="income"
                    stroke="#4caf50"
                    fill="url(#incomeML)"
                    strokeWidth={3}
                    isAnimationActive={true}
                  />

                  <Area
                    type="monotone"
                    dataKey="expense"
                    stroke="#f44336"
                    fill="url(#expenseML)"
                    strokeWidth={3}
                    isAnimationActive={true}
                  />
                </AreaChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Future Income vs Expense Projection
              </Typography>
            </Paper>
          </Grid>


          {/* ML - 3. Top 5 Predicted Expenses */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={predictedHighestFive} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" />
                  <Tooltip />

                  <Bar
                    dataKey="amount"
                    fill="#7b1fa2"
                    barSize={30}
                    isAnimationActive={true}
                    animationDuration={1200}
                  />
                </BarChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Predicted Top 5 Expense Categories
              </Typography>
            </Paper>
          </Grid>


          {/* ML - 4. Predicted Category Spending Trends */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={predictedCategoryTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />

                  {Object.keys(categoryTrend[0] || {})
                    .filter((k) => k !== "month")
                    .map((cat, i) => (
                      <Area
                        key={cat}
                        type="monotone"
                        dataKey={cat}
                        stackId="1"
                        stroke={pieColors[i % pieColors.length]}
                        fill={pieColors[i % pieColors.length]}
                        fillOpacity={0.7}
                        isAnimationActive={true}
                      />
                    ))}
                </AreaChart>
              </ResponsiveContainer>

              <Typography variant="subtitle1" sx={{ mt: 2, textAlign: "center" }}>
                Predicted Category Spending Trends
              </Typography>
            </Paper>
          </Grid>
        </Grid>
      )}
    </Box>
  );
};

export default Analytics;
