import { useEffect, useState } from "react";
import "../styles/addtaskform.css";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {

    const [userData,setUserData]=useState();
     const navigate=useNavigate();

     useEffect(()=>{
          if(localStorage.getItem('login')){
            navigate('/');
          }
     });

    const handleLogin=async()=>{
             let response=await fetch("http://localhost:3200/login",{
              method:'POST',
              body:JSON.stringify(userData),
              headers:{
                'Content-Type':'application/json'
              }
             })
  
             response=await response.json();
             if(response.status){
              console.log("User Logged in Successfully");
              document.cookie="token="+response.token;
              localStorage.setItem('login',userData.email);
              window.dispatchEvent(new Event('localStorage-change'))
              navigate('/');
             }else{
                      alert("Wrong Login Credentials");
            }
    }
  return (
    <div className="form-wrapper">
      <div className="container">
        <h1 className="heading">Login</h1>

        <label htmlFor="email">Email</label>
        <input
         onChange={(event)=>setUserData({...userData,email:event.target.value})}
          id="email"
          type="email"
          placeholder="Enter Your Email"
        />

        <label htmlFor="password">Password</label>
        <input
         onChange={(event)=>setUserData({...userData,password:event.target.value})}
          id="password"
          type="password"
          placeholder="Enter Your Password"
        />

        <button type="button" onClick={handleLogin} className="button">
          Login
        </button>
      <Link to="/signup" className="auth-link">Signup</Link>

      </div>
    </div>
    
  );
}