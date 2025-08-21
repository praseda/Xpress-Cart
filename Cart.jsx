import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart, removeFromCart } from "./cartSlice";
import { Link } from "react-router-dom";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleClearCart = () => {
    if(window.confirm('Are you sure you want to clear the cart?')){
        dispatch(clearCart());
    }
  }
  return (
    <div className="mt-3">
      <h4>Cart Item</h4>
      {cart.length === 0 ? (
        <h5>Your Cart is empty!!</h5>
      ) : (
        <ul className="list-group">
          {cart.map((item) => (
            <li
              className="list-group-item d-flex justify-content-between align-items-center"
              key={item.id}
            >
              <div>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: 50, height: 50, objectFit: "cover" }}
                  className="me-2"
                />
                {item.name} (x {item.quantity})
              </div>
              <div>
                ₹{item.price * item.quantity}
                <button
                  className="btn btn-sm btn-danger ms-3"
                  onClick={() => dispatch(removeFromCart(item.id))}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <Link to='/checkout' className="btn btn-warning mt-3 me-3">
        Checkout
      </Link>
      {cart.length > 0 && (
        <button 
            className="btn btn-danger mt-3" 
            onClick={handleClearCart}
        >
            Clear Cart
        </button>
      )}
      <h4 className="mt-3">Total : ₹ {total}</h4>
    </div>
  );
};

export default Cart;
