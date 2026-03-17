import React from 'react'
import C1 from '../assets/women/c1.png'
import C2 from '../assets/women/c2.png'
import C3 from '../assets/women/c3.png'
import C4 from '../assets/women/c4.png'
export default function Curated4u() {
    const product = [
        { id: 1, img: C1 },
        { id: 2, img: C2},
        { id: 3, img: C3 },
        { id: 4, img: C4 },
    ]
    return (
        <>
            <div className="pic_container">
                <h2>CURATED FOR YOU</h2>
                <div className="pic_section">
                    {
                        product.map((item) => (
                            <div className="card" key={item.id}>

                                <img src={item.img} />

                            </div>
                        ))
                    }
                </div>



            </div>


        </>
    )
}
