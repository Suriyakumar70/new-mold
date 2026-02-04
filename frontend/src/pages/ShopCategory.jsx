import { useContext, useState } from "react";
import './CSS/ShopCategory.css';
import { ShopContext } from "../Context/ShopContext";
import dropdown_icon from '../components/Assets/dropdown_icon.png';
import Item from '../components/Items/Item';


const ShopCategory = (props) => {
  const {all_product}= useContext(ShopContext);
  const [visibleCount, setVisibleCount] = useState(10);
  const categoryKey = (props.category || '').toLowerCase();
  const filteredProducts = (all_product || []).filter(
    item => (item.category || '').toLowerCase() === categoryKey
  );
  return (
    <div className='Shop-category'>
      <img src={props.banner} alt="" />
      <div className='ShopCategory-indexsort'>
        <p>
          <span>Showing 1-{Math.min(visibleCount, filteredProducts.length)}</span> out of {filteredProducts.length} products
        </p>
        <div className='ShopCategory-sort'>
          Sort by <img src={dropdown_icon} alt="" />
        </div>
      </div>
      <div className='ShopCategory-products'>
        {filteredProducts.slice(0, visibleCount).map((item,i)=>{
          return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
        })}
      </div>
      {visibleCount < filteredProducts.length && (
        <div className="ShopCategory-load" onClick={() => setVisibleCount(prev => prev + 10)}>
          Load More
        </div>
      )}
    </div>
    
  );
};

export default ShopCategory;