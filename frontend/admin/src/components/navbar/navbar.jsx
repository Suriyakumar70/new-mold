import React from 'react'
import './navbar.css'
import nav_logo from '../../assets/nav-logo.svg'
import nav_profile from '../../assets/nav_logo_sk.svg'

const navbar = () => {
  return (
    <div className='navbar'>
      <img src={nav_logo} alt="" className="nav-logo" />
      <img src={nav_profile} alt="" className="nav-profile" />
    </div>
  )
}

export default navbar
