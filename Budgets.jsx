import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";

const Budget = () => {
  const [budgets, setBudgets] = useState([]);
  const [form, setForm] = useState({ category: "", amount: "", month: "" });
  const [showAlert, setShowAlert] = useState(false);

  // Load budgets from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("budgets")) || [];
    setBudgets(saved);
  }, []);

  // Save budgets to localStorage whenever updated
  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddBudget = () => {
    if (!form.category || !form.amount || !form.month) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
      return;
    }

    const newBudget = { ...form, id: Date.now() };
    setBudgets([...budgets, newBudget]);
    setForm({ category: "", amount: "", month: "" });
  };

  const handleDelete = (id) => {
    setBudgets(budgets.filter((b) => b.id !== id));
  };

  const totalBudget = budgets.reduce((sum, b) => sum + parseFloat(b.amount || 0), 0);

  return (
    <Box sx={{ p: 4, background: "#0B1B2B", minHeight: "100vh", color: "#F0F0F0" }}>
      <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
        Budget Planner
      </Typography>
      <Typography variant="body1" textAlign="center" sx={{ mb: 4 }}>
        Plan and manage your monthly or category-based budgets.
      </Typography>

      {/* Alert */}
      {showAlert && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please fill in all fields before adding a budget!
        </Alert>
      )}

      {/* Budget Form */}
      <Paper sx={{ p: 3, mb: 5, background: "#102A43", borderRadius: 3, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Add Budget
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" },
            gap: 2,
          }}
        >
          <TextField
            label="Category"
            name="category"
            value={form.category}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }}
          />
          <TextField
            label="Amount (₹)"
            name="amount"
            type="number"
            value={form.amount}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }}
          />
          <TextField
            label="Month"
            name="month"
            type="month"
            value={form.month}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }}
          />
        </Box>
        <Button
          variant="contained"
          color="primary"
          onClick={handleAddBudget}
          sx={{ mt: 2 }}
          fullWidth
        >
          + Add Budget
        </Button>
      </Paper>

      {/* Total Budget */}
      <Paper
        sx={{
          p: 3,
          mb: 5,
          maxWidth: 400,
          mx: "auto",
          background: "linear-gradient(135deg,#1E3A8A,#3B82F6)",
          borderRadius: 3,
          textAlign: "center",
        }}
      >
        <Typography variant="h6" sx={{ color: "#fff" }}>
          Total Budget
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "#fff" }}>
          ₹{totalBudget}
        </Typography>
      </Paper>

      {/* Budget Table */}
      <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
        Budget Overview
      </Typography>
      <TableContainer component={Paper} sx={{ background: "#102A43", borderRadius: 3, maxWidth: 900, mx: "auto" }}>
        <Table>
          <TableHead sx={{ background: "#0B1B2B" }}>
            <TableRow>
              <TableCell sx={{ color: "#F0F0F0" }}>Category</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Amount (₹)</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Month</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Usage</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {budgets.length > 0 ? (
              budgets.map((b) => (
                <TableRow key={b.id} sx={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                  <TableCell sx={{ color: "#F0F0F0" }}>{b.category}</TableCell>
                  <TableCell sx={{ color: "#FFD700", fontWeight: "bold" }}>₹{b.amount}</TableCell>
                  <TableCell sx={{ color: "#F0F0F0" }}>
                    {new Date(b.month + "-01").toLocaleString("default", { month: "long", year: "numeric" })}
                  </TableCell>
                  <TableCell sx={{ width: 150 }}>
                    <LinearProgress
                      variant="determinate"
                      value={Math.random() * 100}
                      sx={{
                        height: 10,
                        borderRadius: 5,
                        "& .MuiLinearProgress-bar": { backgroundColor: "#3B82F6" },
                        backgroundColor: "#1E3A8A",
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(b.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={5} sx={{ textAlign: "center", color: "#888" }}>
                  No budget entries yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Budget;
