import React from "react";
import ProductList from "./components/ProductList";
import "./App.css";

// Import local images (store them in src/assets/images/)
import iphone15 from "./assets/images/iphone.webp";
import galaxyS23 from "./assets/images/samsung.jpg";
import pixel8 from "./assets/images/google.jpg";
import oneplus12 from "./assets/images/oneplus.jpg";


function App() { 
  const products = [  
    {
      title: "iPhone 15",
      price: 1200,
      isAvailable: true,
      discount: 10,
      image: iphone15, // Use the imported variable
    },
    {
      title: "Samsung Galaxy S23",
      price: 999,
      isAvailable: false,
      image: galaxyS23, // Use the imported variable
    },
    {
      title: "Google Pixel 8",
      price: 799,
      isAvailable: true,
      discount: 5,
      image: pixel8, // Use the imported variable
    },
    {
      title: "OnePlus 12",
      price: 699,
      isAvailable: true,
      image: oneplus12, // Use the imported variable
    },
  ];

  return (
    <div className="App">
      <h1>Product Listing</h1>
      <ProductList products={products} />
    </div>
  );
}

export default App;
