import { colors } from '@mui/material'
import React from 'react'
import B1 from '../assets/sneaker/b1.png'
import B2 from '../assets/sneaker/b2.png'
import B3 from '../assets/sneaker/b3.png'
import B4 from '../assets/sneaker/b4.png'

export default function High_tech() {
    const deco = {
        color: 'black',
        textAlign: "center"
    }
    const spans = {
        color: "grey",
        fontWeight: "500"

    }
    const product = [
        { id: 1, img: B1, name: "FumesNX :OISE",price:"$120" },
        { id: 2, img: B2, name: "FumesNX :OISE" ,price:"$120"},
        { id: 3, img: B3, name: "FumesNX :OISE",price:"$120" },
        { id: 4, img: B4, name: "FumesNX :OISE",price:"$120" },
    ]
    return (
        <>
            <div className="pic_container" style={deco}>
                <h2>  BEST IN FUMES <br /><span style={spans}>
                    HIGH TECH BREATHABLE STYLES
                </span>
                </h2>
                <div className="pic_section">

                    {product.map((item) => (
                        <div className="card" key={item.id}>
                            <img src={item.img} />
                            <h3 style={spans}>{item.name}</h3 >
                            <h5>{item.price}</h5>
                        </div>
                    ))}
                </div>


            </div>
        </>
    )
}
