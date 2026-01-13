import { useSelector } from "react-redux";
import * as Yup from 'yup';
import { useFormik } from 'formik'
import usePost from '../../hooks/usePost';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { type ShippingData } from "../../store/shippingSlice";
import { jwtDecode } from 'jwt-decode'
import { RectangleGroupIcon } from "@heroicons/react/24/outline";

interface TokenDecoded {
    email: string,
    exp: number,
    iat: number,
    userId: number
}

const Payment = () => {
    const { res, postError, state, postData } = usePost();
    const shipping = useSelector((state: any) => state.shipping as ShippingData)
    const navigate = useNavigate()
    const decoded: TokenDecoded = jwtDecode(sessionStorage.getItem('session_token')!);
    const sessionId = JSON.parse(localStorage.getItem('cart_session')!).cart_uuid;
    const sessionToken = sessionStorage.getItem('session_token');
    const formik = useFormik({
        initialValues: {
            cardNumber: '',
            nameOnCard: '',
            cvv: '',
            expiry: ''
        },
        validationSchema: Yup.object({
            cardNumber: Yup.string().required('Field is required'),
            nameOnCard: Yup.string().required('Field is required'),
            cvv: Yup.string().max(3).required('Field is required'),
            expiry: Yup.date().required('Field is required')

        }),
        onSubmit: (data) => {
            if (data) {
                const orderData = {
                    "userId": decoded.userId,
                    "transactionId": "Trans-"+shipping.firstName.slice(2) + shipping.lastName.slice(2) + "-" + Date
                    .now(),
                    "fullname": shipping.firstName + " " + shipping.lastName,
                    "address1": shipping.streetAddress,
                    "city": shipping.surbub,
                    "postal": shipping.postalCode,
                    "method": "Courier",
                    "clientId": sessionId,
                    "sessionId": sessionId,
                }
                console.log(orderData);
                //const processedToken = "Bearer "+sessionToken?.split(`"`)[1]
                postData(sessionToken?.split('"')[1], 'api/v1/order', orderData, 'POST');
            }
        }
    })

    useEffect(() => {
       if(res && res.order){
        navigate('/checkout/thankyou');
        localStorage.clear()
       }if(postError && postError.status){
           console.log(postError)
       }
    },[res,postError])
    return (
        <div className="max-w-[700px] w-[90%] m-auto">
            <div className="text-left">
                <p className='text-2xl mb-5'>Payment</p>
                <form action="" onSubmit={formik.handleSubmit}>
                        {!state && postError && postError.status === 500  && <div className='mb-5 p-3 rounded-md bg-red-100'>
                    <p>Something went wrong with the payment. Please try again</p>
                </div>}
                    <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                        Card number
                    </label>
                    <div className="mt-2 mb-5">
                        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                            <input
                                id="cardNumber"
                                name="cardNumber"
                                type="cardNumber"
                                placeholder="Card number"
                                className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.cardNumber}
                            />
                        </div>
                        {formik.touched.cardNumber && formik.errors && formik.errors.cardNumber && <p className='text-right text-red-500 pt-2'>{formik.errors.cardNumber}</p>}
                    </div>

                    <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                        Name on card
                    </label>
                    <div className="mt-2 mb-5">
                        <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                            <input
                                id="nameOnCard"
                                name="nameOnCard"
                                type="text"
                                placeholder="Name on card"
                                className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                value={formik.values.nameOnCard}
                            />
                        </div>
                        {formik.touched.nameOnCard && formik.errors && formik.errors.nameOnCard && <p className='text-right text-red-500 pt-2'>{formik.errors.nameOnCard}</p>}
                    </div>
                    <div className="grid md:grid-cols-12 grid-cols-1 gap-4">
                        <div className="md:col-span-9">
                            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                                Expiration date (MM/YY)
                            </label>
                            <div className="mt-2 mb-5">
                                <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                                    <input
                                        id="expiry"
                                        name="expiry"
                                        type="text"
                                        placeholder="Expiration date (MM/YY)"
                                        className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.expiry}
                                    />
                                </div>
                                {formik.touched.expiry && formik.errors && formik.errors.expiry && <p className='text-right text-red-500 pt-2'>{formik.errors.expiry}</p>}
                            </div>
                        </div>
                        <div className="md:col-span-3">
                            <label htmlFor="email" className="block text-sm/6 font-medium text-gray-900">
                                CVV
                            </label>
                            <div className="mt-2 mb-5">
                                <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 has-[input:focus-within]:outline-2 has-[input:focus-within]:-outline-offset-2 has-[input:focus-within]:outline-indigo-600">
                                    <input
                                        id="cvv"
                                        name="cvv"
                                        type="text"
                                        placeholder="CVV"
                                        className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        value={formik.values.cvv}
                                    />
                                </div>
                                {formik.touched.cvv && formik.errors && formik.errors.cvv && <p className='text-right text-red-500 pt-2'>{formik.errors.cvv}</p>}
                            </div>
                        </div>
                    </div>
                    <div>
                        <button type='submit' className="mt-10 p-2 bg-gray-900 w-[100%] block m-auto text-white rounded-md cursor-pointer">Checkout</button>
                        {/* <p className='pt-2 text-center'>Don't have an account yet? <Link  to="/signup" className='underline'>Sign up</Link></p> */}
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Payment;