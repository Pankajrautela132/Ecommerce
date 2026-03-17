import React from 'react'
import App from './App.jsx'
import Hero from './Hero.jsx'
import './Hero.css'
import Gift from './Gifting.jsx'
import './Gifting.css'
import Category from './Category.jsx'
import './Category.css'
import Fourpic from './Fourpic.jsx'
import Filter_product from './Filter_product.jsx'
import './Filter_product.css'
import Footer from './Footer.jsx'

export default function Home() {
    return (
        <>
            {/* <App /> */}
            <Hero />
            <Gift />
            <Category />
            <Fourpic />
            <Filter_product />
            <Footer />
        </>
    )
}
