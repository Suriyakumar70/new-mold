import React from 'react'
import './NewsLetter.css'

const NewsLetter = () => {
  return (
    <div className='NewsLetter'>
      <h1>Get Exclusive offers on your Email</h1>
      <p>Subscribe to our newsletter and stay updated</p>
      <div>
        <input type="text" placeholder='email id'/>
        <button>Subscribe</button>
      </div>
    </div>
  )
}

export default NewsLetter
