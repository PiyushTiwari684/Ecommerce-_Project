import React, { useContext, useState } from "react";
import { useApi } from "../utilities/utilities";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { AxiosInstance } from "../routes/axiosinstance";
import { GlobalAuthContext } from "../authContext/AuthContext";

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { setloggedIn } = useContext(GlobalAuthContext);

  const navigate = useNavigate();

  // let allUsers = useApi("/users");
  // console.log(allUsers); // ye do baar kyu print ho rahi jab bhi endpoint change ho raha he

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // const login = (e) => {
  //   e.preventDefault();
  //   console.log("login Form Submitted");
  //   console.log(formData);

  //   let authUser = allUsers.find((singleUser) => {
  //     return (
  //       singleUser.email === formData.email &&
  //       singleUser.password === formData.password
  //     );
  //   });
  //   console.log(authUser);

  //   if (authUser) {
  //     toast.success("Login SuccessFully");
  //     navigate("/home");

  //     localStorage.setItem("accesstoken", Date.now());
  //   } else {
  //     toast.error("Invalid Credentials");
  //   }
  // };

  const login = async(e) =>{
    e.preventDefault();
    
    try {
      let res = await AxiosInstance.post("/user/login",{
        email:formData.email,
        password:formData.password
        
      });
      if(res.data.success){
        toast.success(res.data.message);
        setloggedIn(true);
        navigate("/home");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
     
  }
  return (
    // <div className="h-[80vh] w-full flex justify-center flex-col items-center gap-5">
    //   <h1 className="font-bold text-3xl ">Login</h1>
    //   <form action="" className="p-5 rounded shadow-lg border border-gray-200">
    //     <div className="flex flex-col">
    //       <label htmlFor="" className="font-semibold text-sm mb-1">
    //         Email
    //       </label>
    //       <input
    //         className="border border-gray-300"
    //         type="text"
    //         name="email"
    //         value={formData.email}
    //         onChange={handleChange}
    //       />
    //     </div>
    //     <div className="flex flex-col">
    //       <label htmlFor="" className="font-semibold text-sm mb-1">
    //         Password
    //       </label>
    //       <input
    //         className="border border-gray-300"
    //         type="text"
    //         name="password"
    //         value={formData.password}
    //         onChange={handleChange}
    //       />
    //     </div>
    //     <button
    //       onClick={login}
    //       className="bg-blue-300 w-full mt-4 p-1 rounded font-semibold hover:bg-blue-400 hover:text-white cursor-pointer"
    //     >
    //       Login
    //     </button>
    //   </form>
    // </div>

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-100 to-blue-200 px-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md">
        <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
          Login
        </h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your Email"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your Password"
              autoComplete="off"
            />
          </div>
          <button onClick={login} className="w-full bg-blue-500 text-white py-2 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-all duration-300">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
