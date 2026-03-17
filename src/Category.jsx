import React from "react";
import { useNavigate } from "react-router-dom";
import { products } from "./pages/Product_data";

import image1 from "./assets/111.avif";

import img1 from './assets/w1.png'
import img2 from './assets/w2.png'
import img3 from './assets/w3.png'
import img4 from './assets/w4.png'
import img5 from './assets/w5.png'
import img6 from './assets/w6.png'
import img7 from './assets/w7.png'
import img8 from './assets/w8.png'
import img9 from './assets/w9.png'
import img10 from './assets/w10.png'
import img11 from './assets/w11.png'
import img12 from './assets/w12.png'
// import { products } from './DataImg';
const categories = [
  { id: 1,  img: img1 },
  { id: 2,  img: img2 },
  { id: 3,  img: img3 },
  { id: 4,  img: img4 },
  { id: 5,  img: img5 },
  { id: 6,  img: img6 },
  { id: 7,  img: img7 },
  { id: 8,  img: img8 },
  { id: 9,  img: img9 },
  { id: 10,  img: img10 },
  { id: 11,  img: img11 },
  { id: 12,  img: img12 },
  
  
];

export default function Category() {
    const navigate = useNavigate();

  return (
    <section className="category-section">
      <h2 className="heading">CATEGORIES</h2>

      <div className="category-grid">
        {categories.map((item) => (
          <div className="category-card" key={item.id} onClick={() => navigate(`/products/${item.id}`)}>

            <img src={item.img} alt={item.title} />
            {/* <p>{item.title}</p> */}
          </div>
        ))}
      </div>
    </section>
  );
}
