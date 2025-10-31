import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast, ToastContainer } from "react-toastify";

const Login = () => {
  const [formValue, setFormValue] = useState({
    
    userEmail: "",
    userPassword: ""
  });

  let navigate=useNavigate()

  let getOrsetFormValue= (e) => {
     let obj={...formValue}
     let inputName=e.target.name
     let inputValue=e.target.value
     obj[inputName]=inputValue
     setFormValue(obj)
  }

  // Handle form submit
const userLogin = async (e) => {
  e.preventDefault();

  try {
    const resApi = await axios.post(`http://localhost:8000/web/userauth/login`, formValue);
    const resFinal = resApi.data;
          localStorage.setItem('user', JSON.stringify(resFinal));

    console.log(resFinal);


    if (resFinal.status === 1) {
      console.log(resFinal.msg);
      toast.success(resFinal.msg);
      navigate('/dashboard');
    } else {
      toast.error(resFinal.msg);
    }
  } catch (error) {
    console.error("Login failed:", error);
    toast.error("Something went wrong. Please try again.");
  }
};


  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <ToastContainer/>
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Login
        </h2>

        <form onSubmit={userLogin} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              name="userEmail"
              value={formValue.userEmail}
              onChange={getOrsetFormValue}
              required
              placeholder="Enter your email"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="userPassword"
              value={formValue.userPassword}
              onChange={getOrsetFormValue}
              required
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* Submit Button */}
          <button
            type="submit"
            className="cursor-pointer w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Don’t have an account?{" "}
          <a href="/register" className="text-blue-600 hover:underline">
            Register here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
