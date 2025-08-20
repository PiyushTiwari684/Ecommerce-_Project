import React, { useEffect, useState } from 'react'
import { createContext } from 'react'
import { AxiosInstance } from '../routes/axiosinstance';

export const GlobalAuthContext = createContext();

const AuthContext = ({children}) => {
    const [loggedIn, setloggedIn] =  useState(null);
    const [loading,setLoading] =  useState(true);
    const [authUser,setAuthUser] = useState({});

    const checkLoggedInUser = async() =>{
        try {
            // Api call 
            let res = await AxiosInstance.get("/user/me");
            console.log(res.data.data);
            // if user is logged in, returns true 
            if(res.data.success){
                setloggedIn(true);
                setAuthUser(res.data.data)
            }
            // setloggedInUSer to true 

        } catch (error) {
            setloggedIn(false);
            console.log(error);
            // setLogeedInUser to false
        } finally{
            setLoading(false);
            // setLoading to false 
        }
    }

    useEffect(()=>{
        checkLoggedInUser();
    },[loggedIn])
  return  <GlobalAuthContext.Provider value={{loggedIn,setloggedIn,loading,setLoading,checkLoggedInUser,authUser}}>{children}</GlobalAuthContext.Provider>
}

export default AuthContext