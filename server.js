const express = require("express");
const app = express();
const PORT = 3000;

// -------------------------
// Product Data (In-Memory)
// -------------------------
const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 45000, inStock: true },
  { id: 2, name: "Smartphone", category: "Electronics", price: 25000, inStock: true },
  { id: 3, name: "Headphones", category: "Accessories", price: 1500, inStock: false },
  { id: 4, name: "Chair", category: "Furniture", price: 3000, inStock: true },
  { id: 5, name: "Keyboard", category: "Accessories", price: 900, inStock: false }
];

// Serve static files from "public" folder
app.use(express.static("public"));

// -------------------------
// 1. GET /products
// -------------------------
app.get("/products", (req, res) => {
  res.json(products);
});

// -------------------------
// 2. GET /products/categories
// -------------------------
app.get("/products/categories", (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

// -------------------------
// 3. GET /products/instock
// -------------------------
app.get("/products/instock", (req, res) => {
  const inStockProducts = products.filter(p => p.inStock === true);
  res.json(inStockProducts);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
