import React, { useState, useContext } from 'react'
import './Navbar.css'
import Logo from '../Assets/MOLD_Logo_1.png'
import Cart_icon from '../Assets/cart_icon.png'
/*import Cart_icon from '../Assets/cart-logo.jpg'*/
import Login_icon from '../Assets/login-logo.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

const Navbar = () => {
  const [Menu,setMenu] = useState('shop');
  const {CartItem} = useContext(ShopContext);

  const getTotalCartItems = () => {
    let total = 0;
    for (const item in CartItem) {
      if (CartItem[item] > 0) {
        total += CartItem[item];
      }
    }
    return total;
  }

  return (
    <div className='navbar'>
      <div className='nav-logo'>
        <img src={Logo} alt="" />
        <div className='navbar-content'>
          <p>Upgrade</p>
          <p>Your Style</p>
        
        </div>
        
      </div>
      <ul className="nav-menu">
        <li onClick={()=>{setMenu('Shop')}}><Link style={{ textDecoration:'none' ,color:'black'}}to='/'>Shop</Link> {Menu==='Shop'&&<hr/>}</li>
        <li onClick={()=>{setMenu('Jacket')}}><Link style={{ textDecoration:'none', color:'black'}}to='/Jacket'>Jacket </Link>{Menu==='Jacket'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('Tshirt')}}><Link style={{ textDecoration:'none',color:'black' }}to = '/Tshirt'>Tshirt</Link> {Menu==='Tshirt'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('Hoody')}}><Link style={{ textDecoration:'none',color:'black' }}to ='/Hoody'>Hoody</Link> {Menu==='Hoody'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('Pant')}}><Link style={{textDecoration:'none', color:'black'}}to = '/Pant'>Pant</Link> {Menu==='Pant' && <hr/>}</li>
        
      </ul>
      <div className='nav-login-cart'>
        <Link to='/login'><img src={Login_icon} alt="Login" className="nav-login-icon"/></Link>
        <Link to='/Cart'><img src={Cart_icon} alt="Cart"/></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar
