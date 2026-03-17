import React from "react";
import "./custlogin.css";
import App from '../App'
import { useNavigate } from "react-router-dom";

import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../Authentication/firebase";

const googleProvider = new GoogleAuthProvider();

export default function Custlogin() {
<App/>
  const navigate = useNavigate(); // ✅ navigation hook

  // ✅ Google login + redirect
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

  // ✅ Register button redirect
  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <>
      <section className="login-section">
        <div className="login-container">

          <div className="head">
            <h3>Login with The Souled Store</h3>
          </div>

          <div className="link">
            <button>Login</button>
            <button onClick={handleRegister}>Register</button>
          </div>

          <div className="input-sec">
            <div className="btn">
              <button onClick={handleGoogleLogin}>Google</button>
            </div>

            <p>- Or -</p>

            <div className="details">
              <input type="tel" placeholder="Enter Phone Number" required />
              <button>PROCEED</button>
            </div>

            <h3>
              New User? <span onClick={handleRegister} style={{cursor:"pointer", color:"blue"}}>
                Create Account
              </span>
            </h3>

          </div>
        </div>
      </section>
    </>
  );
}
