import React, { useState } from "react";

function LabIndex() {
  // Predefined product array
  const products = [
    { name: "Notebook", price: 100, category: "Stationery" },
    { name: "Pen", price: 20, category: "Stationery" },
    { name: "Backpack", price: 800, category: "Bags" },
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Headphones", price: 1500, category: "Electronics" },
  ];

  // State to track selected category
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Filter products dynamically
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛍️ Product Listing Page</h2>

      {/* Dropdown to select category */}
      <label>Filter by Category: </label>
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{ marginLeft: "10px", padding: "5px" }}
      >
        <option value="All">All</option>
        <option value="Stationery">Stationery</option>
        <option value="Bags">Bags</option>
        <option value="Electronics">Electronics</option>
      </select>

      {/* Product List */}
      <ul style={{ marginTop: "20px" }}>
        {filteredProducts.map((product, index) => (
          <li key={index}>
            <strong>{product.name}</strong> — ₹{product.price} ({product.category})
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LabIndex;