import React, { useEffect, useState } from "react";
import axios from "axios";

const CategorySection = () => {
  const [categories, setCategories] = useState([]);
  const [newCategory, setNewCategory] = useState("");
  const [color, setColor] = useState("#1976d2");
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "",
  });

  // ✅ Fetch categories from backend
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error("Error fetching categories:", error);
    }
  };

  // ✅ Add new category
  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCategory.trim()) return;
    try {
      await axios.post("http://localhost:5000/api/categories", {
        name: newCategory,
        color,
      });
      setNewCategory("");
      setColor("#1976d2");
      fetchCategories();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to add category");
    }
  };

  // ✅ Handle adding expense (mock only for now)
  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!expense.title || !expense.amount || !expense.category)
      return alert("Please fill all fields");
    console.log("Expense Added:", expense);
    setExpense({ title: "", amount: "", category: "" });
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <div className="p-5 bg-white rounded-lg shadow-md w-full max-w-3xl mx-auto space-y-8">
      {/* Add New Category */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">📂 Add new Category</h2>
        <form onSubmit={handleAddCategory} className="flex gap-3 flex-wrap items-center">
          <input
            type="text"
            placeholder="Category Name"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            className="border border-gray-300 rounded-md p-2 flex-1 min-w-[200px] focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-10 w-16 cursor-pointer border border-gray-300 rounded-md"
            title="Pick Category Color"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Add
          </button>
        </form>

        {/* Display all categories */}
        <ul className="mt-4 space-y-2">
          {categories.length === 0 ? (
            <p className="text-gray-500 text-sm">No categories yet.</p>
          ) : (
            categories.map((cat) => (
              <li
                key={cat._id}
                className="flex justify-between items-center border border-gray-200 rounded-md p-2"
              >
                <span className="font-medium text-gray-800">{cat.name}</span>
                <div
                  className="w-5 h-5 rounded-full"
                  style={{ backgroundColor: cat.color }}
                ></div>
              </li>
            ))
          )}
        </ul>
      </div>

      {/* Add Expense Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">💸 Add Expense</h2>
        <form onSubmit={handleAddExpense} className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            placeholder="Title *"
            value={expense.title}
            onChange={(e) => setExpense({ ...expense, title: e.target.value })}
            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="number"
            placeholder="Amount *"
            value={expense.amount}
            onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* ✅ Category Dropdown */}
          <select
            value={expense.category}
            onChange={(e) => setExpense({ ...expense, category: e.target.value })}
            className="border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat._id} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
          >
            Add
          </button>
        </form>
      </div>
    </div>
  );
};

export default CategorySection;
