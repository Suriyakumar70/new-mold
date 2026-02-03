import React, { useState } from 'react'
import './addproducts.css'
import upload_image from '../../assets/upload_area.svg'




const AddProducts = () => {
  const [image,setImage]=useState(false);
  const [productData,setProductData]=useState({
    name:"",
    old_price:"",
    new_price:"",
    category:"Jacket",
    image:""
  });

  const handleImageChange=(e)=>{
    setImage(e.target.files[0]);
  }

  const handleInputChange=(e)=>{
    setProductData({...productData,[e.target.name]:e.target.value});
  }

  const handleAddProduct=async()=>{
    try {
      if (!image) {
        alert('Please select an image');
        return;
      }

      console.log(productData);
      let product = {...productData};

      // Step 1: Upload image
      let formData = new FormData();
      formData.append('product', image);

      const uploadResponse = await fetch('http://localhost:4000/upload', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      const uploadData = await uploadResponse.json();

      if (!uploadData.success) {
        alert('Image upload failed');
        return;
      }

      product.image = uploadData.image_url;

      // Step 2: Add product to database
      const addResponse = await fetch('http://localhost:4000/addproduct', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      const addData = await addResponse.json();

      if (addData.success) {
        alert('Product added successfully');
        setProductData({ name: "", old_price: "", new_price: "", category: "", image: "" });
        setImage(false);
      } else {
        alert('Failed to add product: ' + addData.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('An error occurred: ' + error.message);
    }
  }

  

  return (
    <div className='add-products'>
      <div className="addproduct-itemfield">
        <p>Product title</p>
        <input value={productData.name} onChange={handleInputChange} type="text" name='name' placeholder='Enter product title' />
      </div>
      <div className='addproduct-itemfield'>
        <div className="addproduct-price">
          <p>Old Price</p>
          <input value={productData.old_price} onChange={handleInputChange} type="number" name='old_price' placeholder='Enter old price' />
          <p>New Price</p>
          <input value={productData.new_price} onChange={handleInputChange} type="number" name='new_price' placeholder='Enter new price' />
        </div>
      </div>
      <div className='addproduct-itemfield'>
        <p>Category</p>
        <select value={productData.category} onChange={handleInputChange} name="category" className="addproduct-select">
          <option value="">Select Category</option>
          <option value="Jacket">Jacket</option>
          <option value="Hoody">Hoody</option>
          <option value="T-Shirt">T-Shirt</option>
          <option value="Jeans">Jeans</option>
          <option value="Accessories">Accessories</option>
        </select>
      </div>
      <div className='addproduct-imagefield'>
        <p>Product Image</p>
        <label htmlFor="file-input">
          <img src={image?URL.createObjectURL(image):upload_image} className="upload-image" alt="Upload" />
        </label>
        <input onChange={handleImageChange} type="file" name="image" id="file-input" className='addproduct-image-input' />
      </div>
      <div className="addproduct-btn">
        <button onClick={handleAddProduct} className='add_button'>Add Product</button>
        <button className='cancel_product'>Cancel</button>
      </div>
      
    </div>
  )
}

export default AddProducts
