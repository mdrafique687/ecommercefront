import Header from "./component/Header.jsx";
import Footer from "./component/Footer.jsx";
import Product from "./component/Product.jsx";
import {Outlet} from "react-router-dom";
import { cartItem } from "../ecommerce/context/CartContext.jsx";
import "./ecommerce.css";
import { useState } from "react";

function Home() {
  const [cart,setCart]=useState([]);
  
  function addToCart(productToAdd){
   console.log(cart._id);
    const productExists =cart.find(addedProducts => addedProducts._id===productToAdd._id);
    if(productExists){
      const updatedCart = cart.map(item =>
        item._id === productToAdd._id
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
      setCart(updatedCart);
      console.log(productExists);
      console.log('yssss');
    }
    else
    {
      setCart([...cart,{ ...productToAdd,quantity:1}]);
       // setCart([...cart, { ...productToAdd, quantity: 1 }]);
    }
     console.log(cart);
  }
  return (
    <>
     <cartItem.Provider value={{cart,setCart,addToCart}}>
      <Header />
      <Outlet />
      <Footer />
      </cartItem.Provider>
  </>
  );
}
export default Home;
