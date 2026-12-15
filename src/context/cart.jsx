import { useState, useEffect, useContext, createContext } from "react";

const CartContext = createContext();

const CartContextProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    //first time loading, fetch from localstorage
    let items = localStorage.getItem('cart')

     if(items === null) 
     {
       localStorage.setItem('cart', JSON.stringify([]))
     }else 
     {
       setCart(items)
     }
 
  }, []);

  useEffect(()=>{
     
    localStorage.setItem("cart", JSON.stringify(cart))
  
  }, [cart])


  function addToCart(objCart, qty) {
    setCart((prev) => [...prev, { ...objCart, qty }]);
    console.log(cart);
  }

  function clearCart() {
    setCart([]);
  }

  function removeFromCart(id) {
    setCart((prev) => {
      let newCart = prev.filter((item) => item.id !== id);

      return newCart;
    });
  }

  function increment(id) {
    let item = cart.find((item) => item.id === id);

    item.qty++;
  }

  function decrement(id) {
    let item = cart.find((item) => item.id === id);

    item.qty--;
  }

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        increment,
        decrement,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export function useCart() {
  return useContext(CartContext);
}
export default CartContextProvider;
