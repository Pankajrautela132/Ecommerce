import React from 'react'
// import './Footer.css'
import Insta from '../assets/inst.svg'
import fb from '../assets/facebook.svg'
export default function Wfooter() {



    return (
        <footer>
            <h1>HOMEGROWN INDIAN BRAND</h1>
            <h1>Over 6 Million Happy Customers</h1>

            <div className="grid">
                <div className="col1">
                    <h2>NEED HELP</h2>
                    <ul>
                        <li>Contact us </li>
                        <li> Track Order</li>
                        <li> Return & Refunds</li>
                        <li> FAQs</li>
                        <li> My Account</li>

                    </ul>

                </div>
                <div className="col1">
                    <h2>Company</h2>
                    <ul>
                        <li>About us </li>
                        <li> Investor Relation</li>
                        <li> Careers</li>
                        <li> Gift Vouchar</li>
                        <li> Community Initiatives</li>

                    </ul>

                </div>
                <div className="col1">
                    <h2>More Info</h2>
                    <ul>
                        <li>T&C </li>
                        <li> Privacy Policy</li>
                        <li> Sitemap</li>
                        <li> Get Notified</li>
                        <li> Blogs</li>

                    </ul>

                </div>


            </div>
            <div className="soci">
               {/* <h1>Follow us:-</h1>  */}
               <a href='#'><img src={Insta} /> </a> 
               <a href='#'><img src={fb} /> </a> 
                
            </div>

        </footer>
    )
}
