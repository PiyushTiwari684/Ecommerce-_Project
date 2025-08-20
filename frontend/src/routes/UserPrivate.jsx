import React, {  useContext, useEffect } from 'react'
import { GlobalAuthContext } from '../authContext/AuthContext'
import { Navigate } from 'react-router-dom';

const UserPrivate = ({children}) => {
    let {loggedIn, checkLoggedInUser, loading} = useContext(GlobalAuthContext);

    useEffect(()=>{checkLoggedInUser()},[]);
    
    if(loading){
        return <h1>Loading...</h1>
    }
    
    return loggedIn ? children : <Navigate to={"/login"}/>

}

export default UserPrivate