import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { products } from "./Product_data";
import "../pages/Displayinfo.css";
import { useCart } from "./CartContext";

export default function Displayinfo() {
  const { id } = useParams();                 // ✅ FIX
  const { addToCart } = useCart();            // ✅ USE CONTEXT

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) return <h2>Product not found</h2>;

  const [activeImg, setActiveImg] = useState(product.img[0]);

  return (
    <div className="container1">

      {/* LEFT */}
      <div className="left-sec">
        {product.img.map((image, index) => (
          <div className="box" key={index}>
            <img
              src={image}
              alt="product"
              onClick={() => setActiveImg(image)}
            />
          </div>
        ))}
      </div>

      {/* RIGHT */}
      <div className="right-sec">
        <h2>{product.name}</h2>
        <h3>₹{product.price}</h3>

        <div className="cart-btn">
          <button onClick={() => addToCart(product)}>
            ADD TO CART
          </button>

          <button>ADD TO WISHLIST</button>
        </div>
      </div>

    </div>
  );
}
