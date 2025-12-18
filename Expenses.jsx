import React from "react";
import { useExpenses } from "../context/ExpenseContext";
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
} from "@mui/material";
import { motion } from "framer-motion";

const Expense = () => {
  const { expenses } = useExpenses();

  return (
    <Box
      sx={{
        p: { xs: 2, md: 4 },
        minHeight: "100vh",
        background: "linear-gradient(135deg, #1e88e5, #5e35b1)",
        color: "#fff",
      }}
    >
      {/* Header */}
      <Typography variant="h4" fontWeight={700} sx={{ mb: 4, textAlign: "center" }}>
        Expense Records
      </Typography>

      {/* No expenses */}
      {expenses.length === 0 && (
        <Typography sx={{ textAlign: "center", fontStyle: "italic" }}>
          No expenses found.
        </Typography>
      )}

      {/* Grid cards for expenses */}
      <Grid container spacing={3} sx={{ mb: 5 }}>
        {expenses.map((e, i) => (
          <Grid item xs={12} sm={6} md={4} key={e.id || i}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
            >
              <Paper
                sx={{
                  p: 3,
                  background: "rgba(255,255,255,0.1)",
                  backdropFilter: "blur(6px)",
                  borderRadius: 3,
                  boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
                  "&:hover": {
                    boxShadow: "0 6px 15px rgba(0,0,0,0.4)",
                  },
                  transition: "box-shadow 0.3s ease",
                }}
              >
                <Typography variant="subtitle1" fontWeight="bold" sx={{ mb: 1 }}>
                  {e.category}
                </Typography>
                <Typography>Amount: ₹{parseFloat(e.amount).toLocaleString()}</Typography>
                <Typography>Date: {new Date(e.date).toLocaleDateString("en-IN")}</Typography>
                <Typography>Description: {e.description || "-"}</Typography>
              </Paper>
            </motion.div>
          </Grid>
        ))}
      </Grid>

      {/* Table view for expense history */}
      {expenses.length > 0 && (
        <>
          <Typography variant="h6" sx={{ mb: 2, textAlign: "center" }}>
            Expense History Table
          </Typography>
          <TableContainer
            component={Paper}
            sx={{ background: "rgba(255,255,255,0.1)", borderRadius: 3, maxWidth: 900, mx: "auto" }}
          >
            <Table>
              <TableHead sx={{ background: "rgba(0,0,0,0.2)" }}>
                <TableRow>
                  <TableCell sx={{ color: "#fff" }}>Category</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Amount (₹)</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Date</TableCell>
                  <TableCell sx={{ color: "#fff" }}>Description</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {expenses.map((e) => (
                  <TableRow key={e.id}>
                    <TableCell sx={{ color: "#fff" }}>{e.category}</TableCell>
                    <TableCell sx={{ color: "#FF6B6B", fontWeight: "bold" }}>
                      ₹{parseFloat(e.amount).toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>
                      {new Date(e.date).toLocaleDateString("en-IN")}
                    </TableCell>
                    <TableCell sx={{ color: "#fff" }}>{e.description || "-"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </>
      )}
    </Box>
  );
};

export default Expense;
