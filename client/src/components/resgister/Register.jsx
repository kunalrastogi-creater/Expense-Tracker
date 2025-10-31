import axios from "axios";
import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";

const Register = () => {
  const [formValue, setFormValue] = useState({
    userName: "",
    userEmail: "",
    userPassword: "",
    rePassword:''
  });

  let getOrsetFormValue= (e) => {
     let obj={...formValue}
     let inputName=e.target.name
     let inputValue=e.target.value
     obj[inputName]=inputValue
     setFormValue(obj)
  }

  // Handle form submit
  let userRegister=(e)=>{
   e.preventDefault()
   axios.post(`http://localhost:8000/web/userauth/register`,formValue)
   .then((resApi)=>resApi.data)
   .then((resFinal)=>{
       if(resFinal.status==1)
       {
        console.log(resFinal.msg)
        toast.success(resFinal.msg)
       }
       else{
        toast.error(resFinal.msg)
       }
   }) 
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <ToastContainer/>
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Register
        </h2>

        <form onSubmit={userRegister} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              name="userName"
              value={formValue.userName}
              onChange={getOrsetFormValue}

              required
              placeholder="Enter your username"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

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
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Re-Password
            </label>
            <input
              type="password"
              name="rePassword"
              value={formValue.rePassword}
              onChange={getOrsetFormValue}
              required
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg transition duration-200"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 hover:underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
