import React from 'react'
import './admin.css'
import Slidebar from '../../components/slidebar/slidebar'
import { Routes, Route } from 'react-router-dom'
import AddProduct from '../../components/addproducts/addproducts'
import ListProduct from '../../components/listproducts/listproducts'

const admin = () => {
  return (
    <div className='admin'>
      <Slidebar />
      <Routes>
        <Route path='/addproduct' element={<AddProduct/>} />
        <Route path='/listproduct' element={<ListProduct/>} />
      </Routes>
    </div>
  )
}

export default admin
