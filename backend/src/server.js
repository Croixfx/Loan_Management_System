const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect to database
console.log("DEBUG: Loaded MONGO_URI =", process.env.MONGO_URI);

connectDB();

// Routes
app.get("/", (req, res) => {
  res.send("Loan Management API is running...");
});

// ✅ Add API routes
app.use("/api/auth", authRoutes); 

// Port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
