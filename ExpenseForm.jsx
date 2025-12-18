import React, { useState } from "react";
import { TextField, Button, MenuItem, Box } from "@mui/material";
//import { categories } from "../constants/categories";

const ExpenseForm = ({ userId, onAddExpense }) => {
  const [expenseData, setExpenseData] = useState({
    category: "",
    amount: "",
    date: "",
    description: "",
  });

  const handleChange = (e) => {
    setExpenseData({ ...expenseData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!expenseData.category || !expenseData.amount || !expenseData.date) return;

    const newExpense = {
      ...expenseData,
      amount: parseFloat(expenseData.amount),
      userId,
    };

    onAddExpense(newExpense);
    setExpenseData({ category: "", amount: "", date: "", description: "" });
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(3, 1fr)" },
        gap: 2,
        mt: 2,
      }}
    >
      <TextField
        select
        label="Category"
        name="category"
        value={expenseData.category}
        onChange={handleChange}
        required
      >
        {categories.map((item) => (
          <MenuItem key={item} value={item}>
            {item}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        label="Amount"
        name="amount"
        type="number"
        value={expenseData.amount}
        onChange={handleChange}
        required
      />

      <TextField
        label="Date"
        name="date"
        type="date"
        value={expenseData.date}
        onChange={handleChange}
        InputLabelProps={{ shrink: true }}
        required
      />

      <TextField
        label="Description"
        name="description"
        value={expenseData.description}
        onChange={handleChange}
        multiline
        rows={1}
      />

      <Button variant="contained" color="primary" type="submit" sx={{ gridColumn: "1/-1" }}>
        Add Expense
      </Button>
    </Box>
  );
};

export default ExpenseForm;
