import { createBrowserRouter } from "react-router-dom";
import RegisterPage from "../components/RegisterPage";
import Login from "../components/Login";
import Layout from "../components/Layout";
import Home from "../components/Home";
import Products from "../components/Products";
import UserPrivate from "./userPrivate";

export const myRoutes = createBrowserRouter([
     {
        path:"/",
        element:<Layout/>,
        
        children:[
            {
                index:true, // iska mtlb ki ki isme jo bhi element ham paas karege wo layout element wale path par hi dikhega 
                element:<RegisterPage/>
            },
            {
                path:"/login",
                element:<Login/>
            },
            {
                path:"/home",
                element:<UserPrivate><Home/></UserPrivate>
            },
            {
                path:"/products",
                element: <UserPrivate><Products/></UserPrivate>
            }

        ]
     }
])