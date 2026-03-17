import React, { useState } from 'react'
import S1 from '../assets/sneaker/s1.png'
import S2 from '../assets/sneaker/s2.png'
import S3 from '../assets/sneaker/s3.png'
import S4 from '../assets/sneaker/s4.png'
export default function Fourpic() {
    const [data, setData] = useState(0)
    const product = [
        { id: 1, img: S1, name: "Mortal Kombat" },
        { id: 2, img: S2, name: "Mortal Kombat" },
        { id: 3, img: S3, name: "Mortal Kombat" },
        { id: 4, img: S4, name: "Mortal Kombat" },
    ]
    return (
        <>
            <div className="pic_container">
                 <h2>FRESH OUT THE LAB</h2>
                <div className="pic_section">
                    {product.map((item) => (
                        <div className="card" key={item.id} style={{width:"23%", textAlign:'center'}}>
                            <img src={item.img} />
                            {/* <h5>{item.name}</h5> */}
                        </div>
                    ))}
                </div>
            </div>



        </>
    )
}
