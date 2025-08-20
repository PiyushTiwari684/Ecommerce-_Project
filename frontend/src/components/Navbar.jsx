import React, { Children, useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CartDrawer from "./CartDrawer";
import Avatar from "@mui/material/Avatar";
import { toast } from "react-toastify";
import { GlobalAuthContext } from "../authContext/AuthContext";
import { AxiosInstance } from "../routes/axiosinstance";

const Navbar = () => {
  // let accesstoken = localStorage.getItem("accesstoken");
  const [menuToggle, setmenuToggle] = useState(false);
  const { loggedIn, setloggedIn, authUser } = useContext(GlobalAuthContext);
  // console.log(loggedIn);
  console.log(authUser);
  let navigate = useNavigate();

  const categories = [
    {
      id: "home",
      title: "Home",
      path: "/home",
    },
    {
      id: "products",
      title: "Products",
      path: "/products",
    },
    {
      id: "men",
      title: "Men",
    },
    {
      id: "women",
      title: "Women",
    },
    {
      id: "kids",
      title: "Kids",
    },
    {
      id: "footware",
      title: "Footware",
    },
    {
      id: "accessories",
      title: "Accessories",
    },
    {
      id: "search",
      title: "Search",
    },
  ];

  function stringAvatar(name) {
    console.log(name);

    // split the name store it into a array
    let nameArr = name.split(" ");
    if (nameArr.length >= 1) {
      return {
        children: `${nameArr[0][0]}`,
      };
    } else {
      return {
        children: `${name.split(" ")[0][0]}${name.split(" ")[1][0]}`,
      };
    }
  }
  const handleLogout = async () => {
    // localStorage.removeItem("accesstoken");
    // toast.success("logged out");
    // navigate("/login");

    try {
      let res = await AxiosInstance.post("/user/logout");
      console.log(res);
      if (res.data.success) {
        toast.success(res.data.message);
        setloggedIn(false);
        navigate("/login");
      }
    } catch (error) {
      console.log("Error While logout", error);
      toast.error("User Loggedout successfully");
    }
  };
  return (
    <nav className="absolute top-0 h-[70px] w-full bg-white flex items-center justify-between px-6 shadow z-50">
      <div className="font-extrabold text-3xl text-black select-none">
        MyApp
      </div>

      {loggedIn ? (
        <>
          <section className="flex gap-2">
            {categories.map((ele) => {
              return (
                <Link to={ele.path ? ele.path : "/home"}>
                  <div key={ele.id} className="p-4 font-semibold">
                    {ele.title}
                  </div>
                </Link>
              );
            })}
          </section>
        </>
      ) : null}

      <aside className="flex gap-4 font-semibold">
        {loggedIn ? (
          <>
            <button>
              <CartDrawer />
            </button>
            <Avatar
              sx={{ bgcolor: "black" }}
              {...stringAvatar(authUser.userName)}
            />

            <button
              onClick={handleLogout}
              className="bg-black py-2 px-6 rounded text-white cursor-pointer hover:bg-gray-200 hoverborder hover:text-black"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to={"/login"}>
              <button className="bg-white text-blue-600 px-6 py-2 rounded-lg shadow hover:bg-blue-100 transition font-bold border border-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-400">
                Login
              </button>
            </Link>
            <Link>
              <button className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-700 transition font-bold border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200">
                Signup
              </button>
            </Link>
          </>
        )}
      </aside>
    </nav>
  );
};

export default Navbar;
