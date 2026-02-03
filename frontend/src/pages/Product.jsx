import React, { useContext } from 'react'
import {ShopContext} from '../Context/ShopContext'
import {useParams} from 'react-router-dom';
import Breadcrum from '../components/Breadcrum/Breadcrum';
import ProductDisplay from '../components/ProductDisplay/ProductDisplay'
import RelatedProduct from '../components/RelatedProduct/RelatedProduct';

const Product = () => {
    const { all_product, addCartItem } = useContext(ShopContext);
    const {ProductId} = useParams();
    const Product = all_product.find((e)=> e.id=== Number(ProductId));

  return (
    <div>
      <Breadcrum Product={Product}/>
      <ProductDisplay Product={Product} addCartItem={addCartItem} />
      <RelatedProduct Product={Product}/>
    </div>
  )
}

export default Product
