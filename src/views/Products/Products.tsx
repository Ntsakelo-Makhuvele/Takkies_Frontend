import Navbar from "../../components/Navbar";
import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import sneaker1 from '../../assets/Stylist_sneakers2_boys.jpg'
import sneaker3 from '../../assets/Stylist_sneaker3_boys.jpg'
import { Link } from "react-router-dom";
import useFetch from "../../hooks/useFetch";
import { useEffect } from "react";
import type { EcommerceEvent } from "../../config/dataLayer";
import { useParams,useSearchParams } from "react-router-dom";

const Products = () => {
    const {data,error,loading,getData} = useFetch();
    const [searchParams,setSearchParams] = useSearchParams()
    const category = searchParams.get('category');
    const categoryId = searchParams.get('category_id')

    useEffect(() => {
        getData('',`api/v1/products/${categoryId}`,{})
    },[])

    useEffect(() => {
          if(data){
            const itemsList:any = [];
            data.products.forEach((product:any) => {
                  itemsList.push({item_id:product.id,item_name:product.product,item_brand:product.name,item_category:category,price:Number(product.price),quantity:Number(product.qty)})
            })
            const productsViewEvent : EcommerceEvent = {
                event:"view_item_list",
                ecommerce:{
                     currency:"ZAR",
                     value: 0,
                     items:itemsList
                }
            }
            window.dataLayer = {};
            window.dataLayer = productsViewEvent;
          }
    },[data,error])

    return (
        <div>
            <Navbar />
            <div className="mt-30">
                <div className="h-20">
                    <button className="float-right border border-gray-500 rounded-md p-1 w-[140px] cursor-pointer"><AdjustmentsHorizontalIcon className="size-6 inline"/><p className="inline relative top-[2px] left-1 text-lg">Filter / Sort</p></button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                   {data && data.products.map((product:any,index:any) => (
                   <div className="h-50" key={index}>
                      <Link to={`/product?product_id=${product.id}`}>
                      <img src={sneaker1} alt="" className="h-[100%] w-auto"/>
                      </Link>
                      <Link to={`/product?product_id=${product.id}`} className="hover:text-gray-600">
                      <p className="text-center font-lato-light mt-2">{product.product}</p>
                      </Link>
                      <p className="text-gray-500 text-center font-lato-light">{product.name}</p>
                      <p className="font-bold font-lato-regular">R{product.price}</p>
                   </div>

                   )) 
                   }
                      {/* <div className="h-50">
                                           <Link to="/product?category=boys&product_id=1">
                      <img src={sneaker3} alt="" className="h-[100%] w-auto"/>
                      </Link>
                      <Link to="/product?category=boys&product_id=1" className="hover:text-gray-600">
                      <p className="text-center font-lato-light mt-2">Stylist sneaker 3</p>
                      </Link>
                      <p className="text-gray-500 text-center font-lato-light">Stylist Shoes</p>
                      <p className="font-bold font-lato-regular">R399.99</p>
                   </div>
                      <div className="h-50">
                       
                   </div>
                      <div className="h-50">

                   </div> */}
                </div>
            </div>   
        </div>
    )
}

export default Products;