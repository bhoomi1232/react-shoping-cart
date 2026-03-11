import React, { useState } from "react";
import { Link } from "react-router-dom";

const AdminDashboard = () => {

  const [title,setTitle] = useState("");
  const [price,setPrice] = useState("");
  const [image,setImage] = useState("");

  const handleAddProduct = (e)=>{
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      title,
      price,
      image
    };

    let products = JSON.parse(localStorage.getItem("products")) || [];

    products.push(newProduct);

    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added Successfully");

    setTitle("");
    setPrice("");
    setImage("");
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <form onSubmit={handleAddProduct}>

        <input
        className="form-control my-2"
        placeholder="Product Name"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        />

        <input
        className="form-control my-2"
        placeholder="Price"
        value={price}
        onChange={(e)=>setPrice(e.target.value)}
        />

        <input
        className="form-control my-2"
        placeholder="Image URL"
        value={image}
        onChange={(e)=>setImage(e.target.value)}
        />

        <button className="btn btn-success">
          Add Product
        </button>
        <Link to="/" className="btn btn-primary mb-3">
             Go to Home
        </Link>

      </form>
    </div>
  );
};

export default AdminDashboard;