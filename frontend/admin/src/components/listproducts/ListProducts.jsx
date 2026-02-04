import React, {useState} from 'react'
import './listproducts.css'
import { useEffect } from 'react';
import cancel_icon from '../../assets/cross_icon.png'

const ListProducts = () => {

  const [allproducts,setAllproducts]=useState([]);

  const fetchAllProducts=async()=>{
    await fetch('http://localhost:4000/allproducts')
    .then(res=>res.json())
    .then(data=>{setAllproducts(data)})
  }

  const handleRemoveProduct = async (id) => {
    await fetch('http://localhost:4000/removeproduct', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    fetchAllProducts();
  };

  useEffect(()=>{
    fetchAllProducts();
  },[])

  return (
    <div className='list-products'>
      <h1>All Products</h1>
      <div className="list-product-main">
        <p>Products</p>
        <p>Title</p>
        <p>Category</p>
        <p>Old-Price</p>
        <p>New-Price</p>
        <p>Remove</p>
      </div>
      <div className="list-allproduct">
        <hr />
        {allproducts.map((product,index) => {
          return (
            <div key={index} className="list-product-main list-product-data">
              <img className='product_image' src={product.image} alt={product.name} />
              <p>{product.name}</p>
              <p>{product.category}</p>
              <p>Rs. { product.old_price}</p>
              <p>Rs. { product.new_price}</p>
              <img
                src={cancel_icon}
                alt="Remove"
                className='remove-product-icon'
                onClick={() => handleRemoveProduct(product.id)}
              />
            </div>
          
          )

        })}
      </div>
    </div>
  )
}

export default ListProducts
