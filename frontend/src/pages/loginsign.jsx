import React from 'react'
import { useState } from 'react'
import './CSS/loginsign.css'

const LoginSign = () => {
  const [state, setState] = useState("Login");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: ""
  });

  const login = async()=>{
    console.log("login function executed", formData);
    let responseData;
    await fetch("http://localhost:4000/login", {
      method:'POST',
      headers:{
        accept:'application/form-data',
        'Content-Type':'application/json'
      },
      body:JSON.stringify(formData)
    }).then((res)=>res.json())
    .then((data)=>{
      responseData=data;
      if(responseData.success){
        localStorage.setItem("token",responseData.token);
        window.location.replace("/");
      }
      else{
        alert("Error: "+responseData.errors);
      }
    })
  }

  const changeHandler = (e) =>{
    setFormData({...formData, [e.target.name]: e.target.value});
  }

  const signup = async () =>{
    console.log("signup function executed", formData);
    let responseData;
    await fetch("http://localhost:4000/signup", {
      method:'POST',
      headers:{
        accept:'application/form-data',
        'Content-Type':'application/json'
      },
      body:JSON.stringify(formData)
    }).then((res)=>res.json())
    .then((data)=>{
      responseData=data;
      if(responseData.success){
        localStorage.setItem("token",responseData.token);
        window.location.replace("/");
      }
      else{
        alert("Error: "+responseData.errors);
      }
    })
  }


  return (
    <div className='loginsign'>
      <div className='loginsign-container'>
        <h1>{state}</h1>
        <div className='loginsign-field'>
          {state==="Sign Up" ?<input name='username' value={formData.username} onChange={changeHandler} type="text" placeholder='Your name'/> : null}
          <input name='email' value={formData.email} onChange={changeHandler} type="email" placeholder='Email address'/>
          <input name='password' value={formData.password} onChange={changeHandler} type="password" placeholder='Password'/>
          
        </div>
        <button onClick={state === "Login" ? login : signup}>{state}</button>
        <p className='loginsign-login'>Already have an account? <span className='login_login' onClick={() => setState("Login")}>Login</span></p>
        <p className='loginsign-login'>Create an account? <span className='login_login' onClick={() => setState("Sign Up")}>Sign Up</span></p>
        <div className='loginsign-agree'>
          <input type="checkbox" name='' id=''/>
          By signing up, you agree to our Terms , Data Policy and Cookies Policy.
        </div>
      </div>
      
    </div>
  )
}

export default LoginSign
