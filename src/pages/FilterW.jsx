import React, { useState, useEffect } from 'react';
import Skeleton from "@mui/material/Skeleton";

import P1 from '../assets/women/p1.png';
import P2 from '../assets/women/p2.png';
import P3 from '../assets/women/p3.png';
import P4 from '../assets/women/p4.png';
import P5 from '../assets/women/p5.png';
import P6 from '../assets/women/p6.png';
import P8 from '../assets/women/p8.png';
import P9 from '../assets/women/p9.png';

export default function FilterW() {

    const [activeCategory, setActiveCategory] = useState("All");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => setLoading(false), 1500);
    }, []);

    const Category = [
        "All",
        "Women jean",
    ];

    const products = [
        { id: 1, category: "Women jean", name: "Cargo pants", img: P1 },
        { id: 2, category: "Women jean", name: "Cargo pants", img: P2 },
        { id: 3, category: "Women jean", name: "Cargo pants", img: P3 },
        { id: 4, category: "Women jean", name: "Cargo pants", img: P4 },
        { id: 5, category: "Women jean", name: "Cargo pants", img: P5 },
        { id: 6, category: "Women jean", name: "Cargo pants", img: P6 },
        { id: 8, category: "Women jean", name: "Cargo pants", img: P8 },
        { id: 9, category: "Women jean", name: "Cargo pants", img: P9 },
    ];

    const filteredProducts =
        activeCategory === "All"
            ? products
            : products.filter(item => item.category === activeCategory);

    const ProductSkeleton = () => (
        <div className="product-card">
            <Skeleton variant="rectangular" width="100%" height={220} />
            <div className="product-info">
                <Skeleton variant="text" width="80%" />
                <Skeleton variant="text" width="60%" />
            </div>
        </div>
    );

    return (
        <div className="container">

            <div className="filter-buttons">
                {Category.map(item => (
                    <button
                        key={item}
                        onClick={() => setActiveCategory(item)}
                        className={activeCategory === item ? "active" : ""}
                    >
                        {item}
                    </button>
                ))}
            </div>

            <div className="product-grid">
                {loading
                    ? Array.from({ length: 8 }).map((_, i) => (
                        <ProductSkeleton key={i} />
                    ))
                    : filteredProducts.map(item => (
                        <div className="product-card" key={item.id}>
                            <img src={item.img} alt={item.name} />
                            <div className="product-info">
                                <h4>{item.name}</h4>
                                <p>{item.category}</p>
                            </div>
                        </div>
                    ))
                }
            </div>

        </div>
    );
}
