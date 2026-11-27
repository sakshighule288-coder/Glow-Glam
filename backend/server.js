const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const connectDB = require("./db");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use(cors());
app.use("/images", express.static(path.join(__dirname, "..")));
app.use(express.json());
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// Connect MongoDB
connectDB();

// Test Route
app.get("/", (req, res) => {
    res.send("GLOW & GLAM Backend is Running!");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});