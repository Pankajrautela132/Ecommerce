import React, { useState } from "react";
import "./Gifting.css";
import image1 from "./assets/111.avif";
import image2 from "./assets/112.avif";
import image3 from "./assets/113.avif";
import image4 from "./assets/114.avif";
import image5 from "./assets/115.avif";
import image6 from "./assets/116.avif";
import image7 from "./assets/117.avif";
import image8 from "./assets/118.avif";
import image9 from "./assets/119.avif";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight } from "@fortawesome/free-solid-svg-icons";

function ProductSlider() {
    const products = [
        { id: 1, img: image1, title: "Harry Potter Wand Set", price: "$1200" },
        { id: 2, img: image2, title: "Black Panther Perfume", price: "$1200" },
        { id: 3, img: image3, title: "FC Barcelona T-Shirt", price: "$1200" },
        { id: 4, img: image4, title: "Galactic Fragrance", price: "$1200" },
        { id: 5, img: image5, title: "Mystery Product", price: "$1200" },
        { id: 6, img: image6, title: "Mystery Product", price: "$1200" },
        { id: 7, img: image7, title: "Mystery Product", price: "$1200" },
        { id: 8, img: image8, title: "Mystery Product", price: "$1200" },
        // { id: 9, img: image9, title: "Mystery Product", price: "$1200" },
    ];

    const [index, setIndex] = useState(0);
    const visibleCards = 4;
    const cardWidth = 220; // px

    const nextSlide = () => {
        if (index < products.length - visibleCards) {
            setIndex(index + 4+1);
        }
    };

    const prevSlide = () => {
        if (index > 0) {
            setIndex(index - 4-1);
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
                            <a href="#">  <img src={product.img} alt={product.title} /> </a>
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

export default function Gifting() {
    return (
        <section className="Gift_section">
            <h1>SECRET SANTA
            </h1>
            <h2>GIFTING GUIDE</h2>
            <ProductSlider />
        </section>
    );
}
