import React, { useState } from "react";
import w1 from "../assets/women/o1.png";
import w2 from "../assets/women/o2.png";
import w3 from "../assets/women/o3.png";
import w4 from "../assets/women/o4.png";
import w5 from "../assets/women/o5.png";
import w6 from "../assets/women/o6.png";
import w7 from "../assets/women/o7.png";
// import w6 from "../assets/women/s6.png";
import './Slider.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

function ProductSlider() {
  const products = [
    { id: 1, img: w1, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 2, img: w2, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 3, img: w3, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 4, img: w4, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 5, img: w5, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 6, img: w6, title: "Harry Potter Wand Set", price: "$1200" },
    { id: 7, img: w7, title: "Harry Potter Wand Set", price: "$1200" },
    // { id: 6, img: w6, title: "Harry Potter Wand Set", price: "$1200" },
  ];

  const [index, setIndex] = useState(0);
  const visibleCards = 4;
  const cardWidth = 220; // px

  const nextSlide = () => {
    if (index < products.length - visibleCards) {
      setIndex(index + 4);
    }
  };

  const prevSlide = () => {
    if (index > 0) {
      setIndex(index - 4);
    }
  };

  return (
    <div className="product-slider">
      <button className="nav-btn left" onClick={prevSlide}>
        <FontAwesomeIcon icon={faChevronLeft} />
      </button>

      <div className="slider-window">
        <div
          className="slider-track"
          style={{ transform: `translateX(-${index * cardWidth}px)` }}
        >
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <a href="#">
                <img src={product.img} alt={product.title} />
              </a>
              <h4>{product.title}</h4>
              <h4>{product.price}</h4>
            </div>
          ))}
        </div>
      </div>

      <button className="nav-btn right" onClick={nextSlide}>
        <FontAwesomeIcon icon={faChevronRight} />
      </button>
    </div>
  );
}

export default function Slider() {
  return <ProductSlider />;
}
