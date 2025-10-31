import React, { useState, useEffect } from "react";
import axios from "axios";

const Dashboard = () => {
  const [income, setIncome] = useState("");
  const [expenseData, setExpenseData] = useState({
    amount: "",
    description: "",
    category: "Food",
  });

  const [userDetails, setUserDetails] = useState(null);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

//   const userId = "69043aab917ff34c8d60d388"; // Example — replace with real logged-in user id

  // ✅ Fetch user details + expenses
  const fetchUserDetails = async () => {
    try {
         const userstr = localStorage.getItem('user');
         console.log("User String from localStorage:", userstr);
      if (!userstr) {
        alert('User not found. Please login again.');
        return;
      }
      const user1 = JSON.parse(userstr);
      console.log("Parsed User Object:", user1);
      const userId = user1?.user?._id;
      console.log("Fetched User ID:", userId);
      const res = await axios.get(`http://localhost:8000/api/user/${userId}`);
      setUserDetails(res.data.user);
      setExpenses(res.data.expenses);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching user details:", error);
      setLoading(false);
    }
  };

  // Helper to get current user id from state or localStorage
  const getCurrentUserId = () => {
    if (userDetails && (userDetails._id || userDetails.id)) {
      return userDetails._id || userDetails.id;
    }
    try {
      const userstr = localStorage.getItem("user");
      if (!userstr) return null;
      const user1 = JSON.parse(userstr);
      return user1?.user?._id || user1?._id || null;
    } catch (e) {
      console.error("Error parsing user from localStorage:", e);
      return null;
    }
  };

  useEffect(() => {
    fetchUserDetails();
  }, []);

  // ✅ Add total income
  const handleAddIncome = async (e) => {
    e.preventDefault();
    try {
      const id = getCurrentUserId();
      if (!id) {
        alert("User not found. Please login again.");
        return;
      }
      const res = await axios.post(
        `http://localhost:8000/api/total-income/${id}`,
        { totalIncome: Number(income) }
      );
      alert(res.data.message);
      setIncome("");
      fetchUserDetails(); // Refresh dashboard after adding
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error adding income");
    }
  };

  // ✅ Add expense
  const handleAddExpense = async (e) => {
    e.preventDefault();
    try {
      const id = getCurrentUserId();
      if (!id) {
        alert("User not found. Please login again.");
        return;
      }
      const res = await axios.post(`http://localhost:8000/api/addexpence/${id}`, {
        amount: Number(expenseData.amount),
        description: expenseData.description,
        category: expenseData.category,
      });
      alert(res.data.message);
      setExpenseData({ amount: "", description: "", category: "Food" });
      fetchUserDetails(); // Refresh dashboard after adding
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.message || "Error adding expense");
    }
  };

  if (loading) return <p className="text-lg text-gray-700 mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">💰 Dashboard</h1>

      {/* ✅ User Summary Card */}
      {userDetails && (
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md mb-8 text-center">
          <h2 className="text-2xl font-semibold mb-2">{userDetails.userName}</h2>
          <p className="text-gray-600 mb-4">{userDetails.userEmail}</p>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-green-600 font-bold text-lg">
                ₹{userDetails.totalIncome}
              </p>
              <p className="text-sm text-gray-600">Total Income</p>
            </div>
            <div>
              <p className="text-red-500 font-bold text-lg">
                ₹{userDetails.totalExpense}
              </p>
              <p className="text-sm text-gray-600">Total Expense</p>
            </div>
            <div>
              <p className="text-blue-600 font-bold text-lg">
                ₹{userDetails.currentIncome}
              </p>
              <p className="text-sm text-gray-600">Current Balance</p>
            </div>
          </div>
        </div>
      )}

      {/* ✅ Add Income Form */}
      <form
        onSubmit={handleAddIncome}
        className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">Add Total Income</h2>
        <input
          type="number"
          placeholder="Enter income amount"
          value={income}
          onChange={(e) => setIncome(e.target.value)}
          className="border p-2 w-full rounded-md mb-4"
        />
        <button
          type="submit"
          className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
        >
          Add Income
        </button>
      </form>

      {/* ✅ Add Expense Form */}
      <form
        onSubmit={handleAddExpense}
        className="bg-white shadow-md rounded-xl p-6 w-full max-w-md mb-8"
      >
        <h2 className="text-xl font-semibold mb-4">Add Expense</h2>
        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={expenseData.amount}
          onChange={(e) =>
            setExpenseData({ ...expenseData, amount: e.target.value })
          }
          className="border p-2 w-full rounded-md mb-4"
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={expenseData.description}
          onChange={(e) =>
            setExpenseData({ ...expenseData, description: e.target.value })
          }
          className="border p-2 w-full rounded-md mb-4"
        />
        <select
          name="category"
          value={expenseData.category}
          onChange={(e) =>
            setExpenseData({ ...expenseData, category: e.target.value })
          }
          className="border p-2 w-full rounded-md mb-4"
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Bills</option>
          <option>Shopping</option>
          <option>Entertainment</option>
          <option>Other</option>
        </select>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Add Expense
        </button>
      </form>

      {/* ✅ Expense History Table */}
      <div className="bg-white shadow-md rounded-xl p-6 w-full max-w-2xl">
        <h2 className="text-xl font-semibold mb-4 text-center">
          Expense History
        </h2>
        {expenses.length === 0 ? (
          <p className="text-gray-500 text-center">No expenses added yet.</p>
        ) : (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200 text-left">
                <th className="p-2">Date</th>
                <th className="p-2">Description</th>
                <th className="p-2">Category</th>
                <th className="p-2">Amount</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((exp) => (
                <tr key={exp._id} className="border-b">
                  <td className="p-2">
                    {new Date(exp.date).toLocaleDateString()}
                  </td>
                  <td className="p-2">{exp.description}</td>
                  <td className="p-2">{exp.category}</td>
                  <td className="p-2 text-red-600 font-semibold">
                    ₹{exp.amount}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
