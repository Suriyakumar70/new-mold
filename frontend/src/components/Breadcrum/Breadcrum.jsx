import React from 'react'
import './Breadcrum.css'
import Arrow from '../Assets/breadcrum_arrow.png'

const Breadcrum = (props) => {
    const {Product} = props;
  return (
    <div className='Breadcrum'>
      Home <img src={Arrow} alt='' />Shop <img src={Arrow} alt="" /> {Product.category} <img src={Arrow} alt="" /> {Product.name}
    </div>
  )
}

export default Breadcrum
