import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

// Fetch all expenses
export const getExpenses = () => API.get("/expenses");

// Add a new expense
export const addExpense = (expense) => API.post("/expenses", expense);

// Delete an expense
export const deleteExpense = (id) => API.delete(`/expenses/${id}`);

// Get ML prediction data
export const getPrediction = () => API.get("/predict");

export default API;
