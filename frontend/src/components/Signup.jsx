import { useEffect, useState } from "react";
import "../styles/addtaskform.css";
import { Link, useNavigate } from "react-router-dom";
export default function Signup() {
  const [userData,setUserData]=useState();

   const navigate=useNavigate();

     useEffect(()=>{
          if(localStorage.getItem('login')){
            navigate('/');
          }
     });

  const handleSignUp=async()=>{
           let response=await fetch("http://localhost:3200/signup",{
            method:'POST',
            body:JSON.stringify(userData),
            headers:{
              'Content-Type':'application/json'
            }
           })

           response=await response.json();
           if(response.status){
            console.log("Sign Up Data Successfully Added")
            document.cookie="token="+response.token;
             localStorage.setItem('login',userData.email)
              navigate('/');
             }else{
                      alert("Wrong Login Credentials");
            }
           }
  return (
    <div className="form-wrapper">
      <div className="container">
        <h1 className="heading">Sign Up</h1>

        <label htmlFor="name" >Name</label>
        <input
        onChange={(event)=>setUserData({...userData,name:event.target.value})}
          id="name"
          type="text"
          placeholder="Enter Your Name"
        />

        <label htmlFor="email" >Email</label>
        <input
               onChange={(event)=>setUserData({...userData,email:event.target.value})}

          id="email"
          type="email"
          placeholder="Enter Your Email"
        />

        <label htmlFor="password" >Password</label>
        <input
                onChange={(event)=>setUserData({...userData,password:event.target.value})}

          id="password"
          type="password"
          placeholder="Enter Your Password"
        />

        <button type="button" onClick={handleSignUp} className="button">
          Sign Up
        </button>
      <Link to="/login" className="auth-link">Login</Link>

      </div>
    </div>
  );
}