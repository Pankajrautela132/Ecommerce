import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "./CartContext";
import Emptycart from "../assets/emptyCart.avif";
import "../pages/Cart.css";

export default function Cart() {
  const { cart , removeFromCart} = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-sec">
        <img src={Emptycart} />
        <h2>Your shopping cart is empty.</h2>
        <Link to="/">Continue Shopping</Link>
      </div>
    );
  }
  


  return (
    <div className="cart-sec">
      <h2>MY BAG</h2>

      {cart.map((item) => (
        <div key={item.id} className="cart-item">
            <img src={item.img[0]}/>
          <h3>{item.name}</h3>
          <p>Qty: {item.qty}</p>
          <p>Total: ₹{item.price }</p>
          <button onClick={() => removeFromCart(item.id)}>
            Remove Item
          </button>
        </div>
      ))}
    </div>
  );
}
