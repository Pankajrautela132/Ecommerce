import React, { useEffect, useState } from "react";
import "./Filter_product.css";
import Skeleton from "@mui/material/Skeleton";
import { products } from "./DataImg";

// /* IMAGES */
// import C1 from "./assets/c1.png";
// import C2 from "./assets/c2.png";
// import C3 from "./assets/c3.png";
// import C4 from "./assets/c4.png";
// import C5 from "./assets/c5.png";
// import C6 from "./assets/c6.png";
// import C7 from "./assets/c7.png";
// import C8 from "./assets/c8.png";
// import C9 from "./assets/c9.png";
// import C10 from "./assets/c10.png";
// import C11 from "./assets/c11.png";
// import C12 from "./assets/c12.png";
// import C13 from "./assets/c13.png";
// import C14 from "./assets/c14.png";
// import C15 from "./assets/c15.png";
// import C16 from "./assets/c16.png";

// import h1 from "./assets/h1.png";
// import h2 from "./assets/h2.png";
// import h3 from "./assets/h3.png";
// import h4 from "./assets/h4.png";
// import h5 from "./assets/h5.png";
// import h6 from "./assets/h6.png";
// import h7 from "./assets/h7.png";
// import h8 from "./assets/h8.png";
// import h9 from "./assets/h9.png";
// import h10 from "./assets/h10.png";
// import h11 from "./assets/h11.png";
// import h12 from "./assets/h12.png";
// import h13 from "./assets/h13.png";
// import h14 from "./assets/h14.png";
// import h15 from "./assets/h15.png";

// import s1 from "./assets/s1.png";
// import s2 from "./assets/s3.png";
// import s3 from "./assets/s4.png";
// import s4 from "./assets/s5.png";
// import s5 from "./assets/s6.png";
// import s6 from "./assets/s7.png";
// import s7 from "./assets/s8.png";
// import s8 from "./assets/s9.png";
// import s9 from "./assets/s10.png";
// import s10 from "./assets/s11.png";
// import s11 from "./assets/s2.png";

/* PRODUCT SKELETON CARD */
const ProductSkeleton = () => {
  return (
    <div className="product-card">
      <Skeleton variant="rectangular" width="100%" height={220} />
      <div className="product-info">
        <Skeleton variant="text" width="80%" />
        <Skeleton variant="text" width="60%" />
      </div>
    </div>
  );
};

export default function Filter_product() {
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  /* SIMULATE API LOADING */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const Category = ["All", "Hoodies", "Shoes"];

  

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((item) => item.category === activeCategory);

  return (
    <div className="container">
      {/* FILTER BUTTONS */}
      <div className="filter-buttons">
        {Category.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={activeCategory === cat ? "active" : ""}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PRODUCTS */}
      <div className="product-grid">
        {loading
          ? Array.from({ length: 8 }).map((_, index) => (
              <ProductSkeleton key={index} />
            ))
          : filteredProducts.map((item) => (
              <div key={item.id} className="product-card">
                <img src={item.img} alt={item.name} />
                <div className="product-info">
                  <h4>{item.name}</h4>
                  <p>{item.category}</p>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
