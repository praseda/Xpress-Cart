import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import ProductFrom from "./ProductFrom";
import ProductList from "./ProductList";
import Cart from "./Cart";
import Protected from "./Protected";
import Checkout from "./Checkout";
import Order from "./Order";
import Login from "./Login";
import Register from "./Register";

const MyEcommHome = () => {
  return (
    <>
      <Router>
        <Navbar />
        <div className="container mt-3">
          <Routes>
            {/* <Route path="/" element={<Navbar/>}/> */}
            <Route
              path="/"
              element={
                <>
                  <ProductFrom />
                  <ProductList />
                </>
              }
            />
            <Route path="/cart" element={
              <Protected>
                <Cart />
              </Protected>
            } />
            <Route path="/checkout" element={
              <Protected>
                <Checkout />
              </Protected>
            }/>
            <Route path="/Order" element={
              <Protected>
                <Order />
              </Protected>
            }/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/register" element={<Register/>}/>
          </Routes>
        </div>
      </Router>
    </>
  );
};

export default MyEcommHome;
