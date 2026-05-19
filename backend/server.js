const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();


// ======================
// CONNECT DATABASE
// ======================
connectDB();


// ======================
// MIDDLEWARE
// ======================
app.use(cors());
app.use(express.json());


// ======================
// ROUTES
// ======================
app.use("/api/auth", require("./routes/auth"));
app.use("/api/products", require("./routes/product"));
app.use("/api/orders", require("./routes/order"));


// ======================
// DEFAULT ROUTE
// ======================
app.get("/", (req, res) => {
  res.send("🚀 E-Commerce API is running...");
});


// ======================
// START SERVER
// ======================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});