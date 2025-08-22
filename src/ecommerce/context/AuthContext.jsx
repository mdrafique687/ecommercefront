import React, { createContext, useState, useEffect } from "react";
import Cookies from "js-cookie";
//import { useNavigate } from 'react-router-dom';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  //const navigate = useNavigate();
  const [cktoken, setToken] = useState(() => Cookies.get("token") || null);
  const [ckemail, setEmail] = useState(() => Cookies.get("email") || null);
  const [ckadmin, setAdmin] = useState(() => Cookies.get("admin") || null);
  const [isAuthenticated, setIsAuthenticated] = useState(!!cktoken);

  useEffect(() => {
    if (cktoken) {
      Cookies.set("ckusertoken", cktoken, { expires: 7 });
      if (ckemail) {
        Cookies.set("ckuseremail", ckemail, { expires: 7 });
      }
      if (ckadmin) {
        Cookies.set("ckadmin", ckadmin, { expires: 7 });
      }
      
      setIsAuthenticated(true);
     
      
    } else {
      Cookies.remove("token");
      Cookies.remove("email");
       Cookies.remove("admin");
      setIsAuthenticated(false);
      setEmail(null);
      // if(isAuthenticated)
      // {
      //    navigate('/login');
      // }
    }
  }, [ckadmin,cktoken, ckemail]);

  //  if(isAuthenticated)
  //     {
  //        navigate('/dashboard');
  //     }

  const loginuser = (newToken, userdata) => {
    setToken(newToken);
    setEmail(userdata.email);
    setAdmin(userdata.username)
    //console.log("Logged in:", cktoken, ckemail);
     //navigate('/dashboard');
  };

  const logout = () => {
    setToken(null);
    setEmail(null);
  };

  return (
    <AuthContext.Provider value={{ cktoken, ckemail, isAuthenticated,ckadmin, loginuser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
