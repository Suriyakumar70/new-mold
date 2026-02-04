import React from 'react'
import './RelatedProduct.css'
import Item from '../Items/Item'

const RelatedProduct = ({ category, products, currentProductId }) => {
  const relatedProducts = React.useMemo(() => {
    if (!category || !products) return []
    return products.filter(
      item => item.category === category && item.id !== currentProductId
    ).slice(0, 8)
  }, [category, products, currentProductId])

  return (
    <div className='RelatedProduct'>
        <h1>Related Products</h1>
        <hr />
        <div className="RelatedProduct_item">
          {relatedProducts.map((item,i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
          })}
        </div>
        
    </div>
  )
}

export default RelatedProduct
