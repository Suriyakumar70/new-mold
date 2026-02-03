import React, {useState, useEffect} from 'react'
import './Popular.css'
import Item from '../Items/Item'

const Popular = () => {
  const [popularItems, setPopularItems] = useState([]);

  useEffect(()=>{
    fetch("http://localhost:4000/popularitems")
    .then((res)=>res.json())
    .then((data)=> setPopularItems(data))
    .catch((error)=> {
      console.error("Error fetching popular items:",error);
    })
  }, []);

  return (
    <div className='Popular'>
        <h1>Popular Items</h1>
        <hr />
        <div className='Popular-items'>
            {popularItems.map((item, i) => {
                return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
            })}
        </div>
    </div>
  )
}

export default Popular

/**/