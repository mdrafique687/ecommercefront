//import React from "react"
import React, { useContext,createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
import UserInfo from "../backend/UserInfo";
 import Header from "../backend/Header"
import { Outlet,Link,useNavigate  } from "react-router-dom"
import Footer from "./Footer"
import { AuthContext } from "../context/AuthContext"
///import {  } from 'react-router-dom';

function Dashboard(){
  const navigate = useNavigate();
    const { isAuthenticated, cktoken, ckemail, ckadmin } = useContext(AuthContext);

 useEffect(() => {
   
      
       if(!isAuthenticated)
       {
          navigate('/login');
       }
     
   }, [isAuthenticated,cktoken, ckemail,ckadmin]);
    return(
        
        <>
       
        <div className="d-flex" style={{ minHeight: '100vh' }}>
      {/* <UserInfo/> */}
      <br/>
      <Header  ckadmin={ckadmin}/>
      
      <div className="p-4 flex-grow-1 bg-light">
      <Outlet />
      <Footer /> 
    
      
      </div>
     
    </div>
     

        
      
      </>
    )
}
export default Dashboard