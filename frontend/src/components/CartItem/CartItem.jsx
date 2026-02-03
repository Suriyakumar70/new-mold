import React, { useContext } from 'react'
import './cartItem.css'
import { ShopContext } from '../../Context/ShopContext'
import cancel from '../Assets/cart_cross_icon.png'
import Add_icon from '../Assets/nav_dropdown.png'

const CartItem = () => {
    const {all_product, CartItem,removecartItem,addCartItem,getToatalCart} = useContext(ShopContext);
  return (
    <div className='CartItem'>
        <div className="cart-items">
            <div className="CartItem_fomat_main">
                <p>Product</p>
                <p>Title</p>
                <p>Price</p>
                <p></p>
                <p>Quantity</p>
                <p>     </p>
                <p>Total</p>
            </div>
            <hr />
            {all_product.map((e)=>{
                if (CartItem[e.id]>0) 
                    {
                    return (<div key={e.id}>
                                <div className="CartItem_format CartItem_fomat_main">
                                    <img src={e.image} alt="" className='Producticon'/>
                                    <p>{e.name}</p>
                                    <p>Rs {e.new_price}</p>
                                    <img className='Add_icon' src={Add_icon} alt="" onClick={()=>{addCartItem(e.id)}}/>
                                    <button className='CartItem_quantity'>{CartItem[e.id]}</button>
                                    <img className='Remove_icon' src={cancel} alt="" onClick={()=>{removecartItem(e.id)}}/>
                                    <p>Rs {e.new_price*CartItem[e.id]}</p>
                                
                                </div>
                                <hr />
                            </div>
                        );
                    }
                    return null
                })}
        </div>
        <div className="CartItem_left">
            <div className="CartItem_total">
                <h1>Cart Total</h1>
                <div>
                    <div className="CartTotal_items">
                        <p>Subtotal</p>
                        <p>Rs.  {getToatalCart()} </p>

                    </div>
                    <hr />
                    <div className="CartTotal_items">
                        <p>Shipping </p>
                        <p>Free </p>
                    </div>
                    <hr />
                    <div className="CartTotal_items">
                        <h3>Total</h3>
                        <h3>Rs.  {getToatalCart()}</h3>
                    </div>
                </div>
                <button>Checkout</button>
            </div>
        </div>
        
    </div>
  );
};

export default CartItem
