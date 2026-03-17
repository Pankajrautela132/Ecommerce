import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Home.jsx'
import Womens from './Womens.jsx'
import Sneaker from './sneaker.jsx'
import Custlogin from './Login/Custlogin.jsx'
import Cart from './pages/Cart.jsx'
import Registration from './Login/Registration.jsx'
import Displayinfo from "./pages/Displayinfo";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/women" element={<Womens />} />
      <Route path="/sneaker" element={<Sneaker />} />
      <Route path="/login" element={<Custlogin />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/register" element={<Registration />} />
      <Route path="/products/:id" element={<Displayinfo />} />

      {/* <Route path="/register" element={<Registration />} /> */}
    </Routes>

  )
}
