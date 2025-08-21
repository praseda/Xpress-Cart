import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "./cartSlice";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [user, setUser] = useState({
    name: "",
    mobileNo: "",
    email: "",
    address: "",
  });
  // const [total, setTotal] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const userOrders = JSON.parse(localStorage.getItem(user.email)) || [];
    const newOrder = {
      id: Date.now(),
      items: cart,
      total,
      user,
      date: new Date().toLocaleString(),
    };
    userOrders.push(newOrder);
    localStorage.setItem(user.email, JSON.stringify(userOrders));

    alert(`Thank you ${user.name}, your order successfully placed!`);
    dispatch(clearCart());
    navigate("/");
  };
  return (
    <div className="container mt-3">
      <h3>Checkout</h3>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Full Name"
          required
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Mobile No"
          required
          onChange={(e) => setUser({ ...user, mobileNo: e.target.value })}
        />
        <input
          type="email"
          className="form-control mb-2"
          placeholder="Email"
          required
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Full Address"
          required
          onChange={(e) => setUser({ ...user, address: e.target.value })}
        />
        <button className="btn btn-success">Place Order</button>
      </form>
    </div>
  );
};

export default Checkout;
