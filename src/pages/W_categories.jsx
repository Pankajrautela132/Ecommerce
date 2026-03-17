import React from 'react'

import Wc1 from "../assets/women/wc1.png";
import Wc2 from "../assets/women/wc2.png";
import Wc3 from "../assets/women/wc3.png";
import Wc4 from "../assets/women/wc4.png";
import Wc5 from "../assets/women/wc5.png";
import Wc6 from "../assets/women/wc6.png";
import Wc7 from "../assets/women/wc7.png";
import Wc8 from "../assets/women/wc8.png";



export default function W_categories() {
  const product = [
    { id: 1, img: Wc1 },
    { id: 2, img: Wc2 },
    { id: 3, img: Wc3 },
    { id: 4, img: Wc4 },
    { id: 5, img: Wc5 },
    { id: 6, img: Wc6 },
    { id: 7, img: Wc7 },
    { id: 8, img: Wc8 },

  ]

  return (
    <div className="category-section">
  <h2 className="heading">CATEGORIES</h2>

      <div className="category-grid">
        {product.map(item => (
          <div className="category-card" key={item.id}>
            <img src={item.img} alt={`category-${item.id}`} />
          </div>
        ))}
      </div>
    </div>
  )
}
