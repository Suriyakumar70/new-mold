import React, { useContext, useEffect, useState } from 'react'
import {ShopContext} from '../Context/ShopContext'
import {useParams} from 'react-router-dom';
import Breadcrum from '../components/Breadcrum/Breadcrum';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay'
import RelatedProduct from '../components/RelatedProduct/RelatedProduct';

const Product = () => {
    const { all_product, addCartItem } = useContext(ShopContext);
    const {ProductId} = useParams();
    const Product = all_product.find((e)=> e.id=== Number(ProductId));
    const [allProducts, setAllProducts] = useState([]);

    useEffect(() => {
        fetch('http://localhost:4000/allproducts')
            .then(res => res.json())
            .then(data => setAllProducts(data))
    }, []);

  return (
    <div>
      <Breadcrum Product={Product}/>
      <ProductDisplay Product={Product} addCartItem={addCartItem} />
      <RelatedProduct 
        category={Product?.category} 
        products={allProducts} 
        currentProductId={Product?.id} 
      />
    </div>
  )
}

export default Product
