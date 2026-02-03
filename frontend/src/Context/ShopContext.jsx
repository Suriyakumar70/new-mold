import React, { createContext, useEffect, useState } from "react";



export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
    let Cart ={};
    for (let index = 0; index < 300+1; index++) {
        Cart[index] = 0;
        
    }
    return Cart;
}

const ShopContextProvider = (props) => {

    const [all_product,setAll_product] = useState([]);

    const [CartItem,setCartItem] = useState(getDefaultCart());

    useEffect(()=>{
        fetch("http://localhost:4000/allproducts")
        .then(res=>res.json())
        .then(data=>{
            setAll_product(data);
        })
    },[])
    

    const addCartItem = (itemId) =>{
        setCartItem((prev)=>({...prev,[itemId]:prev[itemId]+1}))
    }
    

    const removecartItem = (itemId) =>{
        setCartItem((prev)=>({...prev,[itemId]:prev[itemId]-1}))

    }

    const getToatalCart = () =>{
        let TotalAmount = 0;
        for(const item in CartItem){
            if(CartItem[item]>0)
            {
                let iteminfo = all_product.find((Product)=>Product.id===Number(item))
                TotalAmount += iteminfo.new_price * CartItem[item]
            }
        }
        return TotalAmount;
    }
    const contextValue = {all_product,CartItem,addCartItem,removecartItem, getToatalCart};


    return (
        <ShopContext.Provider value={contextValue}>
            {props.children}
        </ShopContext.Provider>
    )
}
export default ShopContextProvider
