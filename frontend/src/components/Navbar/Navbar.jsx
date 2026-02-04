import React, { useState, useContext, useEffect, useRef } from 'react'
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
  const [showLogoutDropdown, setShowLogoutDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowLogoutDropdown(false);
      }
    };

    if (showLogoutDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [showLogoutDropdown]);

  const getTotalCartItems = () => {
    let total = 0;
    if (CartItem) {
      for (const item in CartItem) {
        if (CartItem[item] > 0) {
          total += CartItem[item];
        }
      }
    }
    return total;
  }

  const handleLogout = () => {
    localStorage.removeItem("auth-token");
    setShowLogoutDropdown(false);
    window.location.replace('/');
  };

  const toggleLogoutDropdown = () => {
    setShowLogoutDropdown(!showLogoutDropdown);
  };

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
        <li onClick={()=>{setMenu('shop')}}><Link style={{ textDecoration:'none' ,color:'black'}}to='/'>Shop</Link> {Menu==='shop'&&<hr/>}</li>
        <li onClick={()=>{setMenu('jacket')}}><Link style={{ textDecoration:'none', color:'black'}}to='/jacket'>Jacket </Link>{Menu==='jacket'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('tshirt')}}><Link style={{ textDecoration:'none',color:'black' }}to = '/tshirt'>Tshirt</Link> {Menu==='tshirt'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('hoody')}}><Link style={{ textDecoration:'none',color:'black' }}to ='/hoody'>Hoody</Link> {Menu==='hoody'?<hr/>:<></>}</li>
        <li onClick={()=>{setMenu('pant')}}><Link style={{textDecoration:'none', color:'black'}}to = '/pant'>Pant</Link> {Menu==='pant'?<hr/>:<></>}</li>
        
      </ul>
      <div className='nav-login-cart'>
        {localStorage.getItem("auth-token") 
        ? <div className="nav-login-container" ref={dropdownRef}>
            <img 
              src={Login_icon} 
              alt="Account" 
              className="nav-login-icon"
              onClick={toggleLogoutDropdown}
              style={{ cursor: 'pointer' }}
            />
            {showLogoutDropdown && (
              <div className="logout-dropdown">
                <button onClick={handleLogout}>Logout</button>
              </div>
            )}
          </div>
        : <Link to='/login'><img src={Login_icon} alt="Login" className="nav-login-icon"/></Link>
        }
        <Link to='/Cart'><img src={Cart_icon} alt="Cart"/></Link>
        <div className="nav-cart-count">{getTotalCartItems()}</div>
      </div>
    </div>
  )
}

export default Navbar
