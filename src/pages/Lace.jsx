import React from 'react'
import L1 from '../assets/sneaker/l1.png'
import L2 from '../assets/sneaker/l2.png'
import L3 from '../assets/sneaker/l3.png'
import L4 from '../assets/sneaker/l4.png'
export default function Lace() {

    const product = [
        { id: 1, img: L1, price: "$12",name:"Shoe Laces" },
        { id: 2, img: L2, price: "$12" ,name:"Shoe Laces"},
        { id: 3, img: L3, price: "$12" ,name:"Shoe Laces"},
        { id: 4, img: L4, price: "$12",name:"Shoe Laces" },
    ]
    const deco = {

        textAlign:"center"
    }
    
    return (
        <>
            <div className="pic_container">
                <h2>THE LACE EDIT</h2>
                <div className="pic_section">
                    {product.map((item) => (
                        <div className="card" key={item.id}>
                            <img src={item.img} />
                            <h5 style ={deco}>{item.name}</h5>
                            <h5 style ={deco}>{item.price}</h5 >
                        </div>

                    ))}

                </div>


            </div>


        </>
    )
}
