// src/LoginForm.js
import React, { useEffect,useContext,useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { AuthContext } from './ecommerce/context/AuthContext';
import { Link  } from "react-router-dom"
import Cookies from "js-cookie";


const Login = () => {
const navigate = useNavigate();
 const { isAuthenticated, cktoken, ckemail, ckadmin } = useContext(AuthContext);
   useEffect(() => {
     
         
         if(isAuthenticated)
         {
            navigate('/dashboard');
         }
       
     }, [isAuthenticated,cktoken, ckemail,ckadmin]);
  
  const { loginuser } = useContext(AuthContext);
  
  const [message, setMessage] = useState('')
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();

     try {
      const response = await fetch(' http://192.168.9.115:5000/api/loginRoutes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const data = await response.json();
       if (response.ok) { 
        setMessage(data.user); // Login successful
     
        const { token, user } = data;
        
       loginuser(token,user);
        const usercktoken=Cookies.get("ckusertoken");
        const userckemail=Cookies.get("ckuseremail");
       console.log("Logged in ckppp--:", usercktoken, userckemail);
        if (usercktoken && userckemail) 
          {
          navigate("/dashboard"); 
          }
   
    
        
      } else {
        setMessage(data.message || 'Login failed'); // Invalid credentials
      }
    } catch (error) {  // <-- Make sure error is defined here
    //console.error('Error during login:', error);
    setMessage('Something went wrong. Please try again.');
  }
  
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4 text-center">Login</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email address</label>
          <input
            type="email"
            className="form-control"
            id="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            id="password"
            name="password"
            placeholder="Enter password"
            value={formData.password}
            onChange={handleChange}
            autoComplete={formData.password}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;
