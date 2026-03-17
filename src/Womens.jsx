import React from 'react'
import App from './App.jsx'
import Women from './pages/Women.jsx'
import Slider from './pages/Slider.jsx'
import WCategories from './pages/W_categories.jsx'
import Curated4u from './pages/Curated4u.jsx'
import FilterW from './pages/FilterW.jsx'
import Footer from './Footer.jsx'
export default function Womens() {
    return (
        <>
            {/* <App /> */}
            <Women />
            <Slider />
            <WCategories />
            <Curated4u />
            <FilterW />
            <Footer/>
        </>
    )
}
