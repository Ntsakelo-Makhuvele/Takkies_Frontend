'use client'
import { useState } from 'react'
import { WalletIcon, TruckIcon, MapPinIcon, BuildingStorefrontIcon, ReceiptRefundIcon } from '@heroicons/react/24/outline'
import hero from '../../assets/logo_new.png'
import boys from '../../assets/boys.jpg'
import girls from '../../assets/girls.jpg'
import women from '../../assets/women.jpg'
import men from '../../assets/men.jpg'
import { Link } from 'react-router-dom'
import Navbar from '../../components/Navbar'



const Home = () => {
   

    return (
        <div className="bg-white">
            <Navbar />
            <div className="mt-25">
                <img src={hero} className='h-[400px] w-auto block m-auto' />
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-20'>
                <div className="h-[100%] rounded-md relative">
                    <img src={boys} className='h-auto w-[100%] rounded-md'/>
                    <Link to="/products?category=boys&category_id=1">
                    <button className='p-2 bg-gray-900 text-white rounded-[30px] absolute bottom-5 left-10 right-10 cursor-pointer'>SHOP BOYS</button>
                    </Link>
                </div>
                <div className="h-[100%] rounded-md relative">
                    <img src={girls} className='h-auto w-[100%] rounded-md' />
                     <Link to="/products?category=girls&category_id=2">
                    <button className='p-2 bg-gray-900 text-white rounded-[30px] absolute bottom-5 left-10 right-10 cursor-pointer'>SHOP GIRLS</button>
                    </Link>
                </div>
                <div className="h-[100%] rounded-md relative">
                    <img src={women} className='h-auto w-[100%] rounded-md' />
                     <Link to="/products?category=women&category_id=4">
                    <button className='p-2 bg-gray-900 text-white rounded-[30px] absolute bottom-5 left-10 right-10 cursor-pointer'>SHOP WOMEN</button>
                    </Link>
                </div>
                <div className="h-[100%] rounded-md relative">
                    <img src={men} className='h-auto w-[100%] rounded-md' />
                     <Link to="/products?category=men&category_id=3">
                    <button className='p-2 bg-gray-900 text-white rounded-[30px] absolute bottom-5 left-10 right-10 cursor-pointer'>SHOP MEN</button>
                    </Link>
                </div>
            </div>
            <div className='mt-10'>
                <p className='font-lato-italic text-4xl'>Ready to shop your favorites?</p>
                <p className='font-lato-light text-xl max-w-[700px] m-auto text-center pt-2'>Shop the latest sneakers and trainers from anywhere, anytime! Whether you're after high-performance trainers or the freshest street kicks, we’ve got safe and secure payment methods and delivery options to fit any budget. Get the convenience you deserve with the styles you love. Not sure about the fit? Order your takkies online and enjoy the flexibility to return in-store or via courier at your own convenience.</p>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 mt-20">
                <div className="">
                    <div>
                        <WalletIcon className='size-10 block m-auto' />
                        <p className='font-lato-regular font-semibold'>SAFE PAYMENT METHODS</p>
                    </div>
                </div>
                <div className="">
                    <div>
                        <TruckIcon className='size-10 block m-auto' />
                        <p className='font-lato-regular font-semibold'>DELIVERY INFORMATION</p>
                    </div>
                </div>
                <div className="">
                    <div>
                        <MapPinIcon className='size-10 block m-auto' />
                        <p className='font-lato-regular font-semibold'>TRACK MY ORDER</p>
                    </div>
                </div>
                <div className="">
                    <div>
                        <ReceiptRefundIcon className='size-10 block m-auto' />
                        <p className='font-lato-regular font-semibold'>ITEMS RETURN</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;
