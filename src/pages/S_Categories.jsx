import React from 'react'
import C1 from '../assets/sneaker/c1.png'
import C2 from '../assets/sneaker/c2.png'
import C3 from '../assets/sneaker/c3.png'
import C4 from '../assets/sneaker/c4.png'
import C5 from '../assets/sneaker/c5.png'
import C6 from '../assets/sneaker/c6.png'
import C7 from '../assets/sneaker/c7.png'
import C8 from '../assets/sneaker/c8.png'
import Category from './../Category';

export default function S_Categories() {
  const products = [
    {id:1, img:C1},
    {id:2, img:C2},
    {id:3, img:C3},
    {id:4, img:C4},
    {id:5, img:C5},
    {id:6, img:C6},
    {id:7, img:C7},
    {id:8, img:C8},
  ]
  return (
<>
<div className="category-section">
  <h2 className="heading">CATEGORIES</h2>
  <div className="category-grid">
    {products.map((item)=>(
      <div className="category-card" key={item.id}>
        <img src={item.img}/>
      </div>
    ))}
  </div>

</div>


</>
  )
}
