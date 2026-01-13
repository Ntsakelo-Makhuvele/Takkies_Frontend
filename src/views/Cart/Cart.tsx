import Navbar from "../../components/Navbar";
import sneaker1 from '../../assets/Stylist_sneakers2_boys.jpg';
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useEffect, useState } from "react";
import usePost from "../../hooks/usePost";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import axios, { AxiosError } from "axios";
import type { EcommerceEvent } from "../../config/dataLayer";

const Cart = () => {
  const { res, postError, state, postData } = usePost()
  const { data, error, loading, getData, setData, setError } = useFetch();
  const [qty, setQty] = useState<number>(0);
  const [cartId, setCartId] = useState<number>(0);
  const [stockId, setStockId] = useState<number>(0);
  const [session, setSession] = useState('');
  const { setCount } = useCart();
  const navigate = useNavigate();


  useEffect(() => {

    const cartSession = JSON.parse(localStorage.getItem('cart_session')!).cart_uuid;
    setSession(cartSession);
    getData('', `api/v1/cart/${cartSession}`, {});

  }, [loading]);

  useEffect(() => {
    if (data) {
      const itemsList: any = [];
      let total = 0;
      data.cartItems.forEach((product: any) => {
        total += Number(product.total)
        itemsList.push({ item_id: product.sku, item_name: product.product, item_brand: product.brand, item_category: product.category, price: Number(product.total) / Number(product.qty), quantity: Number(product.qty) })
      })
      const productsViewEvent: EcommerceEvent = {
        event: "view_cart",
        ecommerce: {
          currency: "ZAR",
          value: total,
          items: itemsList
        }
      }
      window.dataLayer = {};
      window.dataLayer = productsViewEvent;
    }
  }, [data])



  const handleCartUpdateAdd = (cartId: any, stockId: any, qty: any) => {
    setCartId(cartId);
    setStockId(stockId);
    if (cartId && stockId && qty) {
      postData('', `api/v1/cart/${cartId}/${stockId}/${qty}/${session}`, {}, 'PATCH');
      getData('', `api/v1/cart/${session}`, {});
    }

  }
  useEffect(() => {
    if (res) {
      setCount(res.cart_count);
    }
  }, [res])
  const handleCartUpdateRemove = (cartId: any, stockId: any, qty: any) => {
    setCartId(cartId);
    setStockId(stockId);
    if (cartId && stockId && qty) {
      postData('', `api/v1/cart/${cartId}/${stockId}/${qty}/${session}`, {}, 'PATCH');
      getData('', `api/v1/cart/${session}`, {});

    }

  }

  const handleProceedToCheckOut = () => {
    const sessionToken = sessionStorage.getItem('session_token');
    if (sessionToken) {
      const processedToken = "Bearer " + sessionToken?.split(`"`)[1]
      // getData(processedToken,'api/v1/auth',{});
      axios({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: processedToken,
        },
        url: 'http://localhost:3008/api/v1/auth',
        data: {}
      }).then(response => {
        if (response.status === 200) {
          navigate('/checkout/shipping')
        }
      }).catch((error: AxiosError) => {
        if (error && error.status === 401) {
          console.log(error)
          navigate('/login')
        }
      })
    } if (!sessionToken) {
      navigate('/login')
    }
  }

  useEffect(() => {
    if (data && data.status) {
      console.log(data.status)
      navigate('/checkout/shipping')
    }
    else if (error && error.status === 401) {
      console.log(error.response)
      //navigate('/login')
    }
  }, [data, error]);

  return (
    <div className="">
      <Navbar />
      <div className="mt-30">
        {data && data.cartItems.map((item: any, index: any) => (

          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 border-b border-gray-400 mb-10 p-3" key={index}>
            <div className="w-70 md:col-span-3">
              <img src={sneaker1} className="w-full h-auto" alt="" />
            </div>
            <div className="md:col-span-9">
              <div className="">
                <p className="text-md font-roboto-regular text-left">{item.sku}</p>
                <p className="text-xl font-roboto-regular font-semibold text-left">{item.product}</p>
                <p className="text-xl font-roboto-regular font-semibold text-left">R{item.total}</p>
                <p className="text-lg font-roboto-regular font-semibold text-left">{item.brand}</p>
                <p className="text-md font-roboto-regular font-semibold text-left">{item.size}, {item.color}</p>
              </div>
              <div className="text-left grid items-center mt-5">
                <div>
                  <button type="button" className="w-7 h-7 items-center border rounded-full mr-3 bg-gray-100 cursor-pointer" onClick={() => { handleCartUpdateRemove(item.cart_id, item.stock_id, item.qty - 1) }}>-</button>
                  <input type="number" className="w-10 h-10 border text-center rounded-md [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0" value={item.qty} onChange={() => { }} />
                  <button type="button" className="w-7 h-7 items-center border rounded-full ml-3 bg-gray-100 cursor-pointer" onClick={() => { handleCartUpdateAdd(item.cart_id, item.stock_id, item.qty + 1) }}>+</button>
                </div>
              </div>
            </div>
          </div>
        ))
        }

        <div className="">
          <button type="button" className="mt-3 p-2 bg-gray-900 w-[50%] block m-auto text-white rounded-md cursor-pointer" onClick={handleProceedToCheckOut}>CHECKOUT</button>
        </div>
      </div>
    </div>
  )
}

export default Cart;