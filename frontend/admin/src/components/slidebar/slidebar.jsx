import React from 'react'
import './slidebar.css'
import { Link } from 'react-router-dom'
import add_product_icon from '../../assets/Product_Cart.svg'
import list_product_icon from '../../assets/Product_list_icon.svg'

const slidebar = () => {
  return (
    <div className='slidebar'>
        <Link to={'/addproduct'} style={{textDecoration: 'none'}}>
        <div className="slidebar-item">
           <img src={add_product_icon} alt="Add Product" />
           <p>Add Product </p>
        </div>
        </Link>
        <Link to={'/listproduct'} style={{textDecoration: 'none'}}>
        <div className="slidebar-item">
           <img src={list_product_icon} alt="List Product" />
           <p>List Product </p>
        </div>
        </Link>
      
    </div>
  )
}

export default slidebar
