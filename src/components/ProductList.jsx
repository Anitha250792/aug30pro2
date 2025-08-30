import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <div className="product-list">
      {products.map((product, index) => (
        <ProductCard
          key={index}
          title={product.title}
          price={product.price}
          isAvailable={product.isAvailable}
          discount={product.discount}
        />
      ))}
    </div>
  );
};

export default ProductList;
