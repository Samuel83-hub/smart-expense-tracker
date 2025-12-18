import React, { useState } from "react";
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  TextField,
  MenuItem,
  Collapse,
  Alert,
} from "@mui/material";
import { AddCircleOutline } from "@mui/icons-material";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { useExpenses } from "../context/ExpenseContext";

const Dashboard = () => {
  const { expenses, addExpense, setExpenses } = useExpenses();
  const [showForm, setShowForm] = useState(false);
  const [expenseData, setExpenseData] = useState({
    category: "",
    amount: "",
    date: "",
    description: "",
  });

  const handleChange = (e) =>
    setExpenseData({ ...expenseData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!expenseData.category || !expenseData.amount || !expenseData.date) return;

    const newExpense = {
      ...expenseData,
      amount: parseFloat(expenseData.amount),
      userId: "VitoCorleone",
    };

    try {
      const res = await addExpense(newExpense);
      const created = res.data?.expense || res.data;
      setExpenses((prev) => [created, ...prev]);
      setExpenseData({ category: "", amount: "", date: "", description: "" });
      setShowForm(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDownloadPDF = async () => {
    const element = document.getElementById("dash-report");
    const pdf = new jsPDF("p", "mm", "a4");
    const canvas = await html2canvas(element, { scale: 2 });
    const imgData = canvas.toDataURL("image/png");
    pdf.addImage(imgData, "PNG", 10, 10, 190, 0);
    pdf.save("Dashboard_Report.pdf");
  };

  const handleDownloadCSV = () => {
    const csvContent = [
      ["Category", "Amount", "Date", "Description"],
      ...expenses.map((e) => [e.category, e.amount, e.date, e.description || "-"]),
    ]
      .map((r) => r.join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const link = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = link;
    a.download = "Expense_Report.csv";
    a.click();
  };

  const total = expenses.reduce((a, b) => a + b.amount, 0);
  const count = expenses.length;
  const highest = [...expenses].sort((a, b) => b.amount - a.amount)[0];
  const categoryTotal = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});
  const highestCategory =
    Object.entries(categoryTotal).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";

  return (
    <Box sx={{ p: 4, background: "#0B1B2B", color: "#F0F0F0", minHeight: "100vh" }}>
      {/* HEADER */}
      <Typography
        variant="h4"
        fontWeight={700}
        textAlign="center"
        sx={{ mb: 2 }}
      >
        Dashboard Overview
      </Typography>

      {/* INTRO PARAGRAPH */}
      <Typography textAlign="center" sx={{ mb: 3, color: "#CBD5E1" }}>
        Welcome to your personal Expense Tracker! Monitor your spending, analyze
        your highest expenses, and keep your finances under control. Add new
        expenses regularly and download reports for detailed insights.
      </Typography>

      {/* ALERT / INFO */}
      <Alert severity="info" sx={{ mb: 3, maxWidth: 600, mx: "auto" }}>
        Remember to review your spending categories and add new expenses regularly!
      </Alert>

      {/* SUMMARY CARDS */}
      <Grid
        container
        spacing={3}
        id="dash-report"
        justifyContent="center"
      >
        <Grid item xs={12} md={3}>
          <Paper sx={{ ...cardStyle, background: "linear-gradient(135deg,#1E3A8A,#3B82F6)" }}>
            <Typography>Total Expense</Typography>
            <Typography variant="h4">₹{total}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ ...cardStyle, background: "linear-gradient(135deg,#047857,#10B981)" }}>
            <Typography>Transactions</Typography>
            <Typography variant="h4">{count}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ ...cardStyle, background: "linear-gradient(135deg,#B45309,#F59E0B)" }}>
            <Typography>Highest Category</Typography>
            <Typography variant="h5">{highestCategory}</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={3}>
          <Paper sx={{ ...cardStyle, background: "linear-gradient(135deg,#831843,#C026D3)" }}>
            <Typography>Highest Expense</Typography>
            <Typography variant="h4">₹{highest?.amount || 0}</Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* ACTION BUTTONS */}
      <Box sx={{ mt: 4, textAlign: "center" }}>
        <Button
          variant="contained"
          startIcon={<AddCircleOutline />}
          onClick={() => setShowForm(!showForm)}
          sx={actionButton}
        >
          {showForm ? "Cancel" : "Add Expense"}
        </Button>
        <Button variant="contained" onClick={handleDownloadPDF} sx={actionButton}>
          Download PDF
        </Button>
        <Button variant="contained" onClick={handleDownloadCSV} sx={actionButton}>
          Download CSV
        </Button>
      </Box>

      {/* ADD EXPENSE FORM */}
      <Collapse in={showForm}>
        <Box component="form" onSubmit={handleSubmit} sx={formStyle}>
          <TextField
            select
            name="category"
            label="Category"
            value={expenseData.category}
            onChange={handleChange}
            required
            sx={inputStyle}
          >
            {["Food", "Transport", "Shopping", "Bills", "Entertainment", "Other"].map(
              (c) => (
                <MenuItem value={c} key={c}>
                  {c}
                </MenuItem>
              )
            )}
          </TextField>
          <TextField
            name="amount"
            type="number"
            label="Amount"
            value={expenseData.amount}
            onChange={handleChange}
            required
            sx={inputStyle}
          />
          <TextField
            type="date"
            name="date"
            label="Date"
            value={expenseData.date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            required
            sx={inputStyle}
          />
          <TextField
            name="description"
            label="Description"
            value={expenseData.description}
            onChange={handleChange}
            sx={inputStyle}
          />
          <Button type="submit" variant="contained" sx={submitButton}>
            Add Expense
          </Button>
        </Box>
      </Collapse>

      {/* RECENT ACTIVITY */}
      <Box sx={{ mt: 6 }}>
        <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
          Recent Activity
        </Typography>
        <Paper sx={{ p: 3, background: "#1A2B45", borderRadius: 2 }}>
          {expenses.length === 0 ? (
            <Typography textAlign="center" color="#CBD5E1">
              No recent activity yet.
            </Typography>
          ) : (
            expenses.slice(0, 5).map((e, i) => (
              <Box
                key={i}
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  py: 1,
                  px: 2,
                  background: i % 2 === 0 ? "rgba(255,255,255,0.05)" : "transparent",
                  borderRadius: 1,
                }}
              >
                <Typography sx={{ color: "#E0E0E0" }}>{e.category}</Typography>
                <Typography sx={{ color: "#F0F0F0" }}>₹{e.amount}</Typography>
                <Typography sx={{ color: "#C0C0C0" }}>
                  {new Date(e.date).toLocaleDateString()}
                </Typography>
              </Box>
            ))
          )}
        </Paper>
      </Box>
    </Box>
  );
};

const cardStyle = {
  p: 3,
  borderRadius: 3,
  color: "#F0F0F0",
  textAlign: "center",
  fontWeight: "bold",
  boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
};

const actionButton = {
  m: 1,
  py: 1.2,
  px: 3,
  borderRadius: 3,
  background: "linear-gradient(135deg,#06B6D4,#9333EA)",
};

const formStyle = {
  mt: 3,
  p: 3,
  borderRadius: 3,
  background: "rgba(255,255,255,0.08)",
  display: "grid",
  gap: 2,
  gridTemplateColumns: { xs: "1fr", md: "repeat(2,1fr)" },
};

const inputStyle = {
  background: "white",
  borderRadius: 1,
};

const submitButton = {
  gridColumn: "1/-1",
  mt: 2,
  background: "linear-gradient(135deg,#06B6D4,#9333EA)",
};

export default Dashboard;
