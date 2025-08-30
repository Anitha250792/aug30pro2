import React from "react";
import "./ProductCard.css"; // Optional if you want separate styling

const ProductCard = ({ title, price, isAvailable, discount, image }) => {
  return (
    <div className="product-card">
      <div className="image-container">
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
      <p>Price: ${price}</p>
      {discount > 0 && <p className="discount">{discount}% OFF</p>}
      {!isAvailable && <p className="out-of-stock">Out of Stock</p>}
    </div>
  );
};




// Default Props
ProductCard.defaultProps = {
  discount: 0,
};

export default ProductCard;
