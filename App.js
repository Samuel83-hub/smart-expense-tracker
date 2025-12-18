import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { motion } from "framer-motion";

import Layout from "./components/Layout"; // or "./layout/Layout" depending on your folder structure
import Dashboard from "./pages/Dashboard";
import Income from "./pages/Income";
import Budgets from "./pages/Budgets";
import Expenses from "./pages/Expenses";
import Analytics from "./pages/Analytics";
import Login from "./pages/Login";
import { ExpenseProvider } from "./context/ExpenseContext";

const App = () => {
  return (
    <Router>
      <ExpenseProvider>
        {/* Smooth fade-in animation for the whole app */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <Routes>
            {/* Public route for Login */}
            <Route path="/login" element={<Login />} />

            {/* Protected routes inside Layout */}
            <Route element={<Layout />}>
              <Route index element={<Dashboard />} /> {/* Default route */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/income" element={<Income />} />
              <Route path="/budgets" element={<Budgets />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/expenses" element={<Expenses />} />
            </Route>
          </Routes>
        </motion.div>
      </ExpenseProvider>
    </Router>
  );
};

export default App;
