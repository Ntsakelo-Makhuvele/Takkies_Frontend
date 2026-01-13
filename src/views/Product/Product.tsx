import Navbar from "../../components/Navbar";
import sneaker1 from '../../assets/Stylist_sneakers2_boys.jpg';
import { useSearchParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import usePost from "../../hooks/usePost";
import { useCart } from "../../context/CartContext";
import type { EcommerceEvent } from "../../config/dataLayer";

const Product = () => {
  const cartId = uuidv4();
  //Should created when user add item to cart
  const [searchParams] = useSearchParams();
  const id = searchParams.get('product_id');
  const { data, error, loading, getData } = useFetch();
  const [stockId,setStockId] = useState<number>();
  const [sku,setSku] = useState<string>()
  const [availableQty, setAvailableQty] = useState<number>();
  const [size,setSize] = useState<number>();
  const [cartQty,setCartQty] = useState<number>(1);
  const {res,postError,state,postData} = usePost();
  const {setCount} = useCart(); 
 
  if(!localStorage.getItem('cart_session')){
    localStorage.setItem('cart_session',JSON.stringify({cart_uuid:cartId,expires_at:Date.now() + (1000 * 60 * 60 * 24 * 30)}))
  }
  const  [qtyError,setQtyError] = useState<string>('');
  const [qtyControl, setQtyControl] = useState<number>(1);

  useEffect(() => {
    getData('', `api/v1/product/${Number(id)}`, {})
  }, [])

 const handleSizeSelect = (stockId:number,qty:number,size:number,sku:string) => {
   setStockId(stockId);
   setAvailableQty(qty);
   setSize(size);
   setCartQty(1);
   setSku(sku);
   
     const productDetailEvent: EcommerceEvent = {
       event:'view_item',
       ecommerce: {
        currency:"ZAR",
        value: Number(data.processed.price),
        items: [
        {
          item_id:sku,
          item_brand:data.processed.brand,
          item_name:data.processed.product,
          item_category:data.processed.category,
          price:data.processed.price,
          quantity:availableQty
        }
        ]
       }
     }
     window.dataLayer = {};
     window.dataLayer = productDetailEvent;
 }

 useEffect(() => {
   if(data){
     setSize(data.processed.sizes[data.processed.sizes.length - 1].size)
     setAvailableQty(data.processed.sizes[data.processed.sizes.length - 1].qty);
     setStockId(data.processed.sizes[data.processed.sizes.length - 1].stock_id);
     setSku(data.processed.sizes[data.processed.sizes.length - 1].sku);

     const productDetailEvent: EcommerceEvent = {
       event:'view_item',
       ecommerce: {
        currency:"ZAR",
        value: Number(data.processed.price),
        items: [
        {
          item_id:sku!,
          item_brand:data.processed.brand,
          item_name:data.processed.product,
          item_category:data.processed.category,
          price:Number(data.processed.price),
          quantity:availableQty
        }
        ]
       }
     }
     window.dataLayer = {};
     window.dataLayer = productDetailEvent;
    }
 },[data])
 const handleQtyIncrement = () => {
   if(availableQty! > cartQty){
     setCartQty(cartQty+1);
    }
    setQtyControl(cartQty+1);
    if(qtyControl > availableQty!){
      alert(qtyControl)
      setQtyError('Qty cannot exceeds availabilty')
    }
  }
  const handleQtyDecrement = () => {
    if(cartQty > 1){
      setCartQty(cartQty-1)
    }
    setQtyControl(cartQty-1);
     if(qtyControl < availableQty!){
      setQtyError('')
    }
  }
  
  const handleAddToCart = () => {
    const cartSession = JSON.parse(localStorage.getItem('cart_session')!).cart_uuid
    const data = {
    "user_id":null,
    "client_id":cartSession,
    "session_id":cartSession,
    "stock_id":stockId,
    "qty":cartQty
    }
    postData('','api/v1/cart',data,'POST')
  };

  useEffect(() => {
      if(res){
        const addToCartEvent: EcommerceEvent = {
          event:"add_to_cart",
          ecommerce:{
            currency:"ZAR",
            value:Number(data.processed.price) * cartQty,
            items:[
              {
                item_brand:data.processed.brand,
                item_name:data.processed.product,
                item_category:data.processed.category,
                item_variant:data.processed.color,
                item_size:size,
                item_id:sku!,
                price:Number(data.processed.price),
                quantity:cartQty,
              }
            ]
          }
        }
        window.dataLayer = {};
        window.dataLayer = addToCartEvent;
      }
  },[res])

  
  useEffect(() => {
    if(data){
      setCount(data.cart_count)
    }
  },[data])
  return (
    <div>
      <Navbar />
      <div className="grid grid-cols-1 md:grid-cols-2 mt-20">
        <div>
          <img src={sneaker1} className="" />
        </div>
        {data && data.processed && <div className="pl-5">
          <p className="text-sm font-roboto-regular mt-10 text-left">SKU:{sku}</p>
          <p className="text-2xl font-roboto-regular font-semibold text-left">{data.processed.product}</p>
          <p className="text-2xl font-roboto-regular text-left">{data.processed.price}</p>
          <p className="text-xl font-roboto-regular text-left">{data.processed.brand}</p>
          <div className="mt-5">
            <p className="text-lg font-roboto-regular text-left">color: {data.processed.color}</p>
            <p className="text-lg font-roboto-regular text-left">size: {size}</p>
            <div className="flex gap-2 mt-3">
            {data.processed.sizes.map((sizeData:any,index:any) => (
                <div className="relative" key={index}>
                <input
                  type="radio"
                  id={`size-${sizeData.size}`}
                  name="shoe-size"
                  value={sizeData.size}
                  className="peer hidden"
                  onChange={() => handleSizeSelect(sizeData.stock_id,sizeData.qty,sizeData.size,sizeData.sku)}
                  defaultChecked={index === data.processed.sizes.length - 1 ? true: false}
                />
                <label
                  htmlFor={`size-${sizeData.size}`}
                  className="flex items-center justify-center w-12 h-12 border-2 border-gray-300 rounded-lg cursor-pointer 
               transition-all duration-200
               peer-checked:border-gray-600 peer-checked:bg-slate-50 
               hover:border-blue-400"
                  data-size={`${sizeData.size}`}
                  data-text="Size Picker"
                >
                  <span className="text-sm font-bold peer-checked:text-blue-600">{sizeData.size}</span>
                </label>
              </div>
            ))
              
            }
            </div>
            <div>
              <p className="text-lg font-roboto-regular text-left mt-3">Quantity:<span className="text-red-500">{qtyError}</span></p>
              <div className="text-left mt-3">
                <button type="button" className="w-7 h-7 items-center border rounded-full mr-3 bg-gray-100 cursor-pointer" onClick={handleQtyDecrement}>-</button>
                <input type="number" className="w-10 h-10 border text-center rounded-md [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:m-0 [&::-webkit-inner-spin-button]:m-0" value={cartQty} onChange={(e:any) => setCartQty(e.currentTarget.value)}/>
                <button type="button" className="w-7 h-7 items-center border rounded-full ml-3 bg-gray-100 cursor-pointer" onClick={handleQtyIncrement}>+</button>
              </div>
              <div className="mt-5">
                <p className="font-roboto-regular">Availability: Only {availableQty} left.shop now</p>
                <button type="button" className="mt-3 p-2 bg-gray-900 w-[100%] block m-auto text-white rounded-md cursor-pointer" onClick={handleAddToCart}>ADD TO BAG</button>
              </div>
            </div>
          </div>
        </div>}
      </div>
    </div>
  )
}

export default Product;