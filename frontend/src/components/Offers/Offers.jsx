import React from 'react'
import './Offers.css'
import offerImage_1 from '../Assets/Xyden_Unisex_Straight_Fit_Baggy_Pants_front.webp'
import offerImage_2 from '../Assets/Heat_Unisex_Straight_Fit_Baggy_Pants_back.webp'
import { useNavigate } from 'react-router-dom'

const Offers = () => {
  const navigate = useNavigate();

  const handleShopNow = () => {
    navigate('/Product/36');
    window.scrollTo(0, 0);
  };

  return (
    <div className='Offers'>
      <div className='Offers-left'>
        <h1>Exclusive Offer</h1>
        <p>Get Upto 30% Off On Selected Products. Limited Time Offer. Hurry Up!</p>
        <button onClick={handleShopNow}>Shop Now</button>
      </div>
      <div className='Offers-right'>
        <img src={offerImage_1} alt="" className='front' onClick={handleShopNow} style={{cursor: 'pointer'}}/>
        <img src={offerImage_2} alt="" className='back' onClick={handleShopNow} style={{cursor: 'pointer'}}/>
      </div>
    </div>
  )
}

export default Offers
