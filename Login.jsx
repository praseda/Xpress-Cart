import React, { useState } from "react";
import { auth } from "./firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useDispatch } from "react-redux";
import { setCart } from "./cartSlice";
import { login } from "./authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // ✅ Sign in with Firebase
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const userEmail = userCred.user.email;

      // ✅ Update Redux auth state
      dispatch(login({ email: userEmail, uid: userCred.user.uid }));

      // ✅ Load user's saved cart from localStorage
      const savedCart = JSON.parse(localStorage.getItem(`cart_${userEmail}`)) || [];
      dispatch(setCart(savedCart));

      alert("Login successful!");
      navigate("/");
    } catch (err) {
      alert("Login failed. Please check your email or password.");
      console.error("Firebase Login Error:", err.message);
    }
  };

  return (
    <div className="container mt-3">
      <h3>Login</h3>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          value={password}
          required
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-primary w-100">Login</button>
      </form>
    </div>
  );
};

export default Login;