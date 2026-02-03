import React from 'react'
import './Footer.css'
import logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import whats_app_icon from '../Assets/whatsapp_icon.png'

const Footer = () => {
  return (
    <div className='Footer'>
      <div className='Footer-logo'>
        <img src={logo} alt="" />
        <p>SHOPPER</p>
      </div>
      <ul className='Footer-link'>
        <li>Company</li>
        <li>Products</li>
        <li>Offices</li>
        <li>About</li>
        <li>Content</li>
      </ul>
      <div className='Social-media-icon'>
        <div className='Footer-icon-container'>
            <img src={instagram_icon} alt="" />
        </div>
        <div className='Footer-icon-container'>
            <img src={whats_app_icon} alt="" />
        </div>    
      </div>
      <div className='Footer-copyright'>
          <hr />
          <p>Copyright @2026 - All Rights reserved</p>
        </div>
    </div>
  )
}

export default Footer
