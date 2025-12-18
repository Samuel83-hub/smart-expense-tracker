import React, { useState, useEffect } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";

const Income = () => {
  const [incomes, setIncomes] = useState([]);
  const [form, setForm] = useState({ source: "", amount: "", date: "" });
  const [showAlert, setShowAlert] = useState(false);

  // Load incomes from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("incomes")) || [];
    setIncomes(saved);
  }, []);

  // Save incomes whenever they update
  useEffect(() => {
    localStorage.setItem("incomes", JSON.stringify(incomes));
  }, [incomes]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddIncome = () => {
    if (!form.source || !form.amount || !form.date) {
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 3000);
      return;
    }
    const newIncome = { ...form, id: Date.now() };
    setIncomes([...incomes, newIncome]);
    setForm({ source: "", amount: "", date: "" });
  };

  const handleDelete = (id) => {
    setIncomes(incomes.filter((i) => i.id !== id));
  };

  const totalIncome = incomes.reduce(
    (sum, i) => sum + parseFloat(i.amount || 0),
    0
  );

  return (
    <Box sx={{ p: 4, background: "#0B1B2B", minHeight: "100vh", color: "#F0F0F0" }}>
      {/* Header */}
      <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
        💰 Income Tracker
      </Typography>
      <Typography variant="body1" textAlign="center" sx={{ mb: 4 }}>
        Manage and record your income sources with ease.
      </Typography>

      {/* Alert */}
      {showAlert && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Please fill in all fields before adding income!
        </Alert>
      )}

      {/* Income Form */}
      <Paper sx={{ p: 3, mb: 5, background: "#102A43", borderRadius: 3, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Add New Income
        </Typography>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr 1fr" }, gap: 2 }}>
          <TextField
            label="Income Source"
            name="source"
            value={form.source}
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
            label="Date"
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            variant="outlined"
            size="small"
            fullWidth
            sx={{ input: { color: "#fff" }, label: { color: "#aaa" } }}
            InputLabelProps={{ shrink: true }}
          />
        </Box>
        <Button
          variant="contained"
          color="primary"
          onClick={handleAddIncome}
          sx={{ mt: 2 }}
          fullWidth
        >
          + Add Income
        </Button>
      </Paper>

      {/* Total Income */}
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
          Total Income
        </Typography>
        <Typography variant="h4" sx={{ fontWeight: 700, color: "#fff" }}>
          ₹{totalIncome.toLocaleString()}
        </Typography>
      </Paper>

      {/* Income Table */}
      <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
        Income History
      </Typography>
      <TableContainer component={Paper} sx={{ background: "#102A43", borderRadius: 3, maxWidth: 900, mx: "auto" }}>
        <Table>
          <TableHead sx={{ background: "#0B1B2B" }}>
            <TableRow>
              <TableCell sx={{ color: "#F0F0F0" }}>Source</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Amount (₹)</TableCell>
              <TableCell sx={{ color: "#F0F0F0" }}>Date</TableCell>
              <TableCell sx={{ color: "#F0F0F0", textAlign: "center" }}>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {incomes.length > 0 ? (
              incomes.map((i) => (
                <TableRow key={i.id} sx={{ borderBottom: "1px solid rgba(255,255,255,0.2)" }}>
                  <TableCell sx={{ color: "#F0F0F0" }}>{i.source}</TableCell>
                  <TableCell sx={{ color: "#4ADE80", fontWeight: "bold" }}>
                    ₹{parseFloat(i.amount).toLocaleString()}
                  </TableCell>
                  <TableCell sx={{ color: "#F0F0F0" }}>{i.date}</TableCell>
                  <TableCell sx={{ textAlign: "center" }}>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(i.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={4} sx={{ textAlign: "center", color: "#888" }}>
                  No income records yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default Income;
