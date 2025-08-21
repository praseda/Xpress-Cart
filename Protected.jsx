import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

// const Protected = ({ children }) => {
//   const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

//   if(!isLoggedIn){
//     alert('Please login to access this page');
//     return isLoggedIn ? children : <Navigate to="/login" />;
//   }
  
// };

const Protected = ({ children }) => {
  const isLoggedIn = useSelector((state) => state.auth.isLoggedIn);

  if (!isLoggedIn) {
    alert("Please login to access this page");
    return <Navigate to="/login" />;
  }

  return children;
};


export default Protected;
