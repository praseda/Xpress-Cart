import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addProduct } from "./productSlice";

const ProductFrom = () => {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProduct = {
      id: Date.now(),
      name,
      category,
      price: parseFloat(price),
      description,
      image,
    };
    dispatch(addProduct(newProduct));
    setName("");
    setCategory("");
    setDescription("");
    setPrice("");
    setImage("");
  };

  return (
    <div className="card p-3 my-3">
      <h4>Add New Product</h4>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Product Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        />
        <input
          type="text"
          className="form-control mb-2"
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="number"
          className="form-control mb-2"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          className="form-control mb-2"
          placeholder="Product Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <button className="btn btn-primary w-100">Add Product</button>
      </form>
    </div>
  );
};

export default ProductFrom;
