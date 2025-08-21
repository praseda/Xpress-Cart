import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./cartSlice";

const ProductList = () => {
  const products = useSelector((state) => state.products);
  const dispatch = useDispatch();

  return (
    <div className="row">
      {products.map((product) => (
        <div className="col-md-4 mb-3" key={product.id}>
          <div className="card h-100">
            <img
              src={product.image}
              alt={product.name}
              className="card-img-top"
              style={{ height: 200, objectFit: "cover" }}
            />
            <div className="card-body">
              <h6 className="card-title">{product.category}</h6>
              <h5 className="card-title">{product.name}</h5>
              <p>
                <strong>₹ {product.price}</strong>
              </p>
              <p>{product.description}</p>
              <button
                className="btn btn-success w-100"
                onClick={() => dispatch(addToCart(product))}
              >
                Add To Cart
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
