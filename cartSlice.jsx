import { createSlice } from "@reduxjs/toolkit";
import { auth } from "./firebase";

// const getUserKey = () => {
//   const user = auth.currentUser;
//   return user ? `cart_${user.email}` : 'guest_user';
// }
// const savedCart = JSON.parse(localStorage.getItem(getUserKey())) || [];

const initialState = [];
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existing = state.find((item) => item.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      const authState = JSON.parse(localStorage.getItem("persist:root")) || {};
      const authData = authState.auth ? JSON.parse(authState.auth) : {};
      const userKey = authData.user?.email ? `cart_${authData.user.email}` : "guest_user";

      localStorage.setItem(userKey,JSON.stringify(state));
    },

    removeFromCart: (state, action) => {
      const updatedCart = state.filter(item => item.id !== action.payload);

      const authState = JSON.parse(localStorage.getItem("persist:root")) || {};
      const authData = authState.auth ? JSON.parse(authState.auth) : {};
      const userKey = authData.user?.email ? `cart_${authData.email}` : "guest_user";
      localStorage.setItem(userKey,JSON.stringify(updatedCart));
      
      return updatedCart;
    },
    setCart : (state, action) => action.payload,

    clearCart: () => {
      const authState = JSON.parse(localStorage.getItem("persist:root")) || {};
      const authData = authState.auth ? JSON.parse(authState.auth) : {};
      const userKey = authData.user?.email ? `cart_${authData.email}` : "guest_user";
      localStorage.removeItem(userKey);
      return [];
    },
  },
});

export const { addToCart, removeFromCart, clearCart, setCart } = cartSlice.actions;
export default cartSlice.reducer;
