import React from "react";
import "./ProductCard.css";
import productImage from "../assets/product.jpg";

function ProductCard() {
  return (
    <div className="product-card">

      <img
        src={productImage}
        alt="Product"
        className="product-image"
      />

      <img
        src="/product-public.jpg"
        alt="Product"
        className="product-image"
      />

      <h2>Smart Watch</h2>

      <p>Price: ₹1999</p>

      <button>Buy Now</button>

    </div>
  );
}

export default ProductCard;