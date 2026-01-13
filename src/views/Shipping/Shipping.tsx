import * as Yup from 'yup';
import {useFormik} from 'formik'
import usePost from '../../hooks/usePost';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useDispatch,useSelector } from "react-redux";
import { setShipping, type ShippingData } from '../../store/shippingSlice';


const Shipping = () => {
  const shipping = useSelector((state:any) => state.shipping as ShippingData)
   // const {res,postError,state,postData} = usePost();
    //const [loginData,setLoginData] = useState<any>(); 
    const dispatch = useDispatch();
    const navigate = useNavigate()
    const formik = useFormik({
        initialValues:{
            firstName:shipping.firstName,
            lastName:shipping.lastName,
            email:shipping.email,
            mobile:shipping.mobile,
            streetAddress:shipping.streetAddress,
            region:shipping.region,
            surbub:shipping.surbub,
            postalCode:shipping.postalCode
        },
        validationSchema: Yup.object({
            email: Yup.string().email().required('Field is required'),
            firstName:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            lastName:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            mobile:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            streetAddress:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            region:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            surbub:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
            postalCode:Yup.string().min(2,'This field must contain 2 or more characters').required('Field is required'),
        }),
        onSubmit: (data:ShippingData) => {
            if(data){
               dispatch(setShipping(data));
               navigate('/checkout/payment');
            }
        }
    })

    // useEffect(() => {
    //     if(res){
    //             if(res && res.accessToken){
    //                 sessionStorage.setItem('session_token',JSON.stringify(res.accessToken));
    //                 navigate('/');
    //             }   
    //     }

    // },[res]);

    return (
         <div className="max-w-[700px] w-[90%] m-auto">
            <div className="text-left">
            <p className='text-2xl mb-5'>Shipping Details</p>
            <form action="" onSubmit={formik.handleSubmit}>
      <label htmlFor="firstName" className="block text-sm/6 font-medium text-gray-900">
        First Name
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="First Name"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.firstName}
          />
        </div>
        {formik.touched.firstName && formik.errors && formik.errors.firstName && <p className='text-right text-red-500 pt-2'>{formik.errors.firstName}</p>}
      </div>
         <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Last Name
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Last Name"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.lastName}
          />
        </div>
                  {formik.touched.lastName && formik.errors && formik.errors.lastName && <p className='text-right text-red-500 pt-2'>{formik.errors.lastName}</p>}
      </div>
           <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Email
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Email"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.email}
          />
        </div>
                  {formik.touched.email && formik.errors && formik.errors.email && <p className='text-right text-red-500 pt-2'>{formik.errors.email}</p>}
      </div>
                 <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Mobile Number
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="mobile"
            name="mobile"
            type="telephone"
            placeholder="Mobile Number"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.mobile}
          />
        </div>
    {formik.touched.mobile && formik.errors && formik.errors.mobile && <p className='text-right text-red-500 pt-2'>{formik.errors.mobile}</p>}
      </div>
       <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Street Address
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="streetAddress"
            name="streetAddress"
            type="text"
            placeholder="Street Address"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.streetAddress}
          />
        </div>
                  {formik.touched.streetAddress && formik.errors && formik.errors.streetAddress && <p className='text-right text-red-500 pt-2'>{formik.errors.streetAddress}</p>}
      </div>
       <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Region
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="region"
            name="region"
            type="region"
            placeholder="Region"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.region}
          />
        </div>
                {formik.touched.region && formik.errors && formik.errors.region && <p className='text-right text-red-500 pt-2'>{formik.errors.region}</p>}
      </div>
       <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Surbub
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="surbub"
            name="surbub"
            type="text"
            placeholder="Surbub"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.surbub}
          />
        </div>
                {formik.touched.surbub && formik.errors && formik.errors.surbub && <p className='text-right text-red-500 pt-2'>{formik.errors.surbub}</p>}
      </div>
       <label htmlFor="lastName" className="block text-sm/6 font-medium text-gray-900">
        Postal Code
      </label>
      <div className="mt-2 mb-5">
        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
          <input
            id="postalCode"
            name="postalCode"
            type="text"
            placeholder="Postal Code"
            className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
               onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            value={formik.values.postalCode}
          />
        </div>
                 {formik.touched.postalCode && formik.errors && formik.errors.postalCode && <p className='text-right text-red-500 pt-2'>{formik.errors.postalCode}</p>}
      </div>
        <div>
            <button type='submit' className="mt-10 p-2 bg-gray-900 w-[100%] block m-auto text-white rounded-md cursor-pointer">Proceed to payment</button>
            {/* <p className='pt-2 text-center'>Don't have an account yet? <Link  to="/signup" className='underline'>Sign up</Link></p> */}
        </div>
            
            </form>  
    </div>
        </div>
    )
}

export default Shipping;