import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import Home from './views/Home'
import Products from './views/Products'
import Product from './views/Product'
import Cart from './views/Cart'
import Login from './views/Login'
import Register from './views/Register'
import Shipping from './views/Shipping'
import Payment from './views/Payment'
import ThankYou from './views/ThankYou'

function App() {
 
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/product" element={<Product />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Register />} />
      <Route path="/checkout/shipping" element={<Shipping />} />
      <Route path="/checkout/payment" element={<Payment />} />
      <Route path="/checkout/thankyou" element={<ThankYou />} />
    </Routes>
  )
}

export default App
