import React, { useContext } from 'react'
import './ProductDisplay.css'
import start_icon from '../Assets/star_icon.png'
import start_Dull from '../Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'


const ProductDisplay = (props) => {
    const {Product} = props;
    const {addCartItem} = useContext(ShopContext);
  return (
    <div className='ProductDisplay'>
      <div className='ProductDisplay_left'>
        <div className="ProductDisplay_img_list">
            <img src={Product.image} alt="" />
            <img src={Product.image} alt="" />
            <img src={Product.image} alt="" />
            <img src={Product.image} alt="" />
        </div>
        <div className="ProductDisplay_img">
            <img className='Product_main_image' src={Product.image} alt="" />
        </div>
      </div>
      <div className="ProductDisplay_right">
        <h1>{Product.name}</h1>
        <div className="ProductDisplay_start">
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <img src={start_icon} alt="" />
            <img src={start_Dull} alt="" />
            <p>(122)</p>
        </div>
        <div className='ProductDisplay_right_prices'>
          <div className="Product_newPrice">Rs. {Product.new_price}</div>
          <div className="Product_oldPrice">Rs. {Product.old_price}</div>
          
        </div>
        <div className='ProductDisplay_description'>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Deleniti, distinctio?Lorem ipsum dolor sit amet consectetur adipisicing elit. Ea, iure?</p>
          <div className='ProductDisplay_right_size'>
            <h1>Select size</h1>
            <div className="ProductDisplay_right_size">
              <div>S</div>
              <div>M</div>
              <div>L</div>
              <div>XL</div>
            </div>
          </div>
          <button type="button" className='ProductDisplay_button' onClick={(e) => { e.preventDefault(); addCartItem(Product.id); }}>Add to Cart</button>
          <p className='ProductDisplay_category'><span>Category :</span> Men, Jacket</p>
          <p className='ProductDisplay_category'><span>Tags :</span> Modern, Latest</p>
        </div>
      </div>
    </div>
  )
}

export default ProductDisplay
