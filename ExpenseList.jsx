// src/components/ExpenseList.jsx
import React from "react";
import { useExpenses } from "../context/ExpenseContext";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  TableContainer,
  Typography,
} from "@mui/material";

const ExpenseList = () => {
  const { expenses } = useExpenses();

  if (expenses.length === 0) {
    return (
      <Paper sx={{ p: 3, borderRadius: 3, textAlign: "center", mt: 3 }}>
        <Typography variant="body1" color="text.secondary">
          No expenses added yet.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer component={Paper} sx={{ borderRadius: 3, mt: 3 }}>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#E8EAF6" }}>
            <TableCell><strong>Title</strong></TableCell>
            <TableCell><strong>Category</strong></TableCell>
            <TableCell><strong>Amount (₹)</strong></TableCell>
            <TableCell><strong>Date</strong></TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {expenses.slice().reverse().map((exp) => (
            <TableRow key={exp.id} hover>
              <TableCell>{exp.title || "Untitled"}</TableCell>
              <TableCell>{exp.category}</TableCell>
              <TableCell>₹{exp.amount}</TableCell>
              <TableCell>
                {exp.date
                  ? new Date(exp.date).toLocaleDateString("en-IN")
                  : "-"}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ExpenseList;
