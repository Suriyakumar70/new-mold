import React from 'react'
import './Hero.css'

import arrow_icon from '../Assets/arrow.png'
import Hero_icon from '../Assets/hero_img.png'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div className='Hero'>
        <div className='hero-icon-left'>
            <h2>New Arriavals</h2>
            <div>
                <div className='hand-icon'>
                    <p>New</p>
                </div>
                <p>collection</p>
                <p>for everyone</p>
            </div>
            <div className='hero-latest-btn'>
                <div>
                    <Link to="/Jacket" style={{textDecoration:"none"}}><button >Latest Collection <img src={arrow_icon} alt="" /></button></Link>
                
            </div>
            </div>
        </div>
        <div className='hero-icon-right'>
            <img src={Hero_icon} alt="" />
            
        </div>
      
    </div>
  )
}

export default Hero
