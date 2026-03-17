import React from 'react'
import './Registration.css'

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../Authentication/firebase";
const googleProvider = new GoogleAuthProvider();
export default function Registration() {

 const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("User:", result.user);

      // ✅ redirect after login
      navigate("/register");

    } catch (error) {
      console.error("Google Login Error:", error.message);
    }
  };

  return (
    <>
      <section className='Registration-sec'>
        <h2>Register with The Souled Store</h2>

        <div className="btn">
                <button onClick={handleGoogleLogin}>Google</button>
        </div>

        <h5>-OR-</h5>

        <form className='form-sec'>
          <div className="name">
            <input type='text' placeholder='Name' />
            <input type='text' placeholder='Last Name' />
          </div>

          <input type="email" placeholder='Enter Gmail' />
          <input type='password' placeholder='Create New Password' />
          <input type='password' placeholder='Confirm Password' />
          <input type="date" />
          <input type='number' placeholder='Enter Phone Number' />

          <button type="submit" className='reg-btn'>
            REGISTER
          </button>
        </form>
      </section>
    </>
  )
}
