import { createContext, useContext, useEffect, useState } from "react";
import useFetch from "../hooks/useFetch";


type CartContextType = {
    count: number
    setCount: (n: number) => void
    increment: (by?: number) => void
    reset: () => void
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }:any) {
    const [count, setCount] = useState(0)
    const {data,error,loading,getData} = useFetch();

    useEffect(() => {
         if(!data){
           if(JSON.parse(localStorage.getItem('cart_session')!)){
             const cartSession = JSON.parse(localStorage.getItem('cart_session')!).cart_uuid
             getData('',`api/v1/cart/${cartSession}`,{});
           }
         }
    },[data])

    useEffect(() => {
        if(data){
          const qtyTot = data.cartItems.reduce((accumulator:any,currentValue:any) => accumulator + currentValue.qty,0);
          setCount(qtyTot)
        }
    },[data]);

  const increment = (by = 1) => setCount(c => c + by)
  const reset = () => setCount(0)

  return (
    <CartContext.Provider value={{ count, setCount, increment, reset }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within CartProvider")
  return ctx
}
