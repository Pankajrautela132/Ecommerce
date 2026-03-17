import React, { useState } from 'react'
import './Fourpic.css'
import img1 from './assets/f1.png'
import img2 from './assets/f2.png'
import img3 from './assets/f3.png'
import img4 from './assets/f4.png'
export default function Fourpic() {
    const [data, setData] = useState(0)
    const Product2 = [
        { id: 1, img: img1 },
        { id: 2, img: img2 },
        { id: 3, img: img3 },
        { id: 4, img: img4 },
    ]

    return (
        <>

            <section className='pic_container'>
                <h2>CURATED FOR YOU</h2>
                <div className="pic_section">
                    {Product2.map((item) => (
                        <div className="card" key={item.id}>
                            <img src={item.img} />
                        </div>


                    ))
                    }


                </div>

            </section>





        </>
    )
}
