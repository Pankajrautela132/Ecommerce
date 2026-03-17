import { useEffect, useRef, useState } from "react";
import { Link } from 'react-router-dom'
import "./App.css";
import Logo from "./assets/logo.png";
import SearchIcon from "./assets/bsearch.png";
import User from "./assets/buser.png";
import Cart from "./assets/cart.png";
import Menu from "./assets/menu.png";
import { products } from "./DataImg";
import './Category'

export default function App() {
  const [search, setSearch] = useState("");
  const searchRef = useRef(null);
const [theme , setTheme]=  useState("white")
const handlechange = ()=>{
  setTheme(e => e=== "white" ? "dark":"white" )
}
useEffect(()=>{
  if(theme ==="white"){
    document.body.style.backgroundColor="white"
  }
  else{
    document.body.style.backgroundColor="black"
  }
},[theme])
  const searchbar = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ OUTSIDE CLICK LOGIC
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setSearch("");
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <marquee behavior="scroll" direction="left" scrollamount="6">
        🎄✨ Happy Christmas & New Year Offer! ✨🎄 Grab exciting discounts and festive deals today!
      </marquee>

      <section className="navbar">
        <img src={Logo} className="logo" alt="logo" />

        {/* 🔍 SEARCH WRAPPER (IMPORTANT) */}
        <div ref={searchRef} className="search_bar">
          <input
            type="text"
            placeholder="Enter Something"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="search-icon">
            <img src={SearchIcon} alt="search" />
          </div>

          {/* 🔎 SEARCH RESULTS */}
          {search && (
            <ul className="search-results">
              {searchbar.length > 0 ? (
                searchbar.map((item) => (
                  <li key={item.id}>{item.name}</li>
                ))
              ) : (
                <li>No product found</li>
              )}
            </ul>
          )}
        </div>

        <div className="link">
          <ul>
            <li><Link to="/">Men</Link></li>
            <li><Link to="/women">Women</Link></li>
            <li><Link to="/sneaker">Sneakers</Link></li>
            <li> <Link to='/Login'>  <img src={User} alt="user" /> </Link> </li>
            <li> <Link to='/Cart'>     <img src={Cart} alt="cart" /> </Link></li>
            <li><img src={Menu} alt="menu" /></li>
          </ul> 
          {/* <button onClick={handlechange} className="mode-btn" >dark mode</button> */}
        </div>
      </section>
      {/* <Category/> */}
    </>
  );
}
