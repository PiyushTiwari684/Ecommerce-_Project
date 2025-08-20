import React, { useState } from "react";
import { toast } from "react-toastify";
import { AxiosInstance } from "../routes/axiosinstance.js";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    // confirmPassword: "",
    
  });

  let navigate = useNavigate();

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // const validateInputs = (data) => {
  //   let { username, email, password, confirmPassword } = data;

  //   if (username.trim() === "") {
  //     toast.error("user name cannot be empty");
  //     return false;
  //   } else if (username.trim().length < 6) {
  //     toast.error("Username should be of atleast 6 characters");
  //     return false;
  //   } else if (email.trim() === "") {
  //     toast.error(" email is required");
  //     return false;
  //   } else if (email.trim().length < 8) {
  //     toast.error("email should be of 8 characters");
  //     return false;
  //   } else if (password.trim() === "") {
  //     toast.error("password is required");
  //     return false;
  //   } else if (password !== confirmPassword) {
  //     toast.error("password did not match");
  //     return false;
  //   } else {
  //     console.log("User registered");
  //     return true;
  //   }
  // };

  const register = async (e) => {
    e.preventDefault();
    // if (!validateInputs(formData)) return;
    console.log(formData);

    // try {
    //   let res = await AxiosInstance.post("/users", formData);
    //   console.log(res);
    //   toast.success("Registered Successfully");

    //   navigate("/login");

    //   setFormData({
    //     username: "",
    //     email: "",
    //     password: "",
    //     // confirmPassword: "",
    //   });
    // } catch (error) {
    //   toast.error("unable to register");
    //   console.log(error);
    // }

    try {
     let res =  await AxiosInstance.post("/user/register",{
      userName:formData.username,
      email:formData.email,
      password:formData.password
     });
     if(res.data.success){
      toast.success(res.data.message);
      navigate("/login");
     }
    } catch (error) {
      console.log("Error While registering ", error);
      toast.error(error.response.data.message);;
    }
  };

  return (
    <div className="min-h-screen w-full flex justify-center items-center bg-gradient-to-r from-blue-100 via-blue-200 to-blue-300">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
          Register
        </h1>
        <form className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label
              htmlFor="username"
              className="text-sm font-semibold text-gray-700 mb-1"
            >
              Username
            </label>
            <input
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="username"
              id="username"
              value={formData.username}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="email"
              className="text-sm font-semibold text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col">
            <label
              htmlFor="password"
              className="text-sm font-semibold text-gray-700 mb-1"
            >
              Password
            </label>
            <input
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          {/* <div className="flex flex-col">
            <label
              htmlFor="confirmPassword"
              className="text-sm font-semibold text-gray-700 mb-1"
            >
              Confirm Password
            </label>
            <input
              className="border border-gray-300 p-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="confirmPassword"
              id="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div> */}
          <button
            onClick={register}
            className="mt-2 w-full bg-blue-500 text-white font-semibold py-2 rounded hover:bg-blue-600 transition duration-300 cursor-pointer"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegisterPage;
