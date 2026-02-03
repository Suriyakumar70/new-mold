import React from 'react'
import './CSS/loginsign.css'

const loginsign = () => {
  return (
    <div className='loginsign'>
      <div className='loginsign-container'>
        <h1>Sign-up</h1>
        <div className='loginsign-field'>
          <input type="text" placeholder='Your name'/>
          <input type="email" placeholder='Email address'/>
          <input type="password" placeholder='Password'/>
          
        </div>
        <button >Sign Up</button>
        <p className='loginsign-login'>Already have an account? <span className='login_login'>Login</span></p>
        <div className='loginsign-agree'>
          <input type="checkbox" name='' id=''/>
          By signing up, you agree to our Terms , Data Policy and Cookies Policy.
        </div>
      </div>
      
    </div>
  )
}

export default loginsign
