const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const listEndpoints = require("express-list-endpoints");

require("dotenv").config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Import routes
const connectDB = require("./config/db");
// const UserRoutes = require("./routes/Users.routes");
// const Banner = require("./routes/Banner.routes");
const Category = require("./routes/category.routes");
const Products = require("./routes/product.routes");
// const SubCategory = require("./routes/subCategory.routes");
// const Cart = require("./routes/cart.routes");

// Register routes
// app.use("/api/auth", UserRoutes);
// app.use("/api/ads", Banner);
app.use("/api/category", Category);
// app.use("/api/subcategory", SubCategory);
app.use("/api/product", Products);
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
// app.use("/api/cart", Cart);

// Health check
app.get("/", (req, res) => {
  res.send("You are connected");
});

// Connect to MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  const BASE_URL = `http://localhost:${PORT}`;
  console.log(`🚀 Server running at ${BASE_URL}\n`);

  // List all routes
  console.log("📂 Available Routes:\n");
  try {
    const routes = listEndpoints(app);
    routes.forEach((route) => {
      route.methods.forEach((method) => {
        console.log(`${method.padEnd(7)} ${route.path}`);
      });
    });
    console.log(`\n✅ Total routes: ${routes.length}\n`);
  } catch (error) {
    console.error("❌ Error listing routes:", error.message);
  }
});
