const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// ==========================
// IMPORT AUTH MIDDLEWARE
// ==========================
const { verifyToken, isAdmin } = require("../middleware/auth");


// ==========================
// GET ALL PRODUCTS
// ==========================
router.get("/", async (req, res) => {
  try {

    const products = await Product.find().sort({ createdAt: -1 });

    res.json(products);

  } catch (err) {

    res.status(500).json({
      error: "Failed to fetch products"
    });

  }
});


// ==========================
// GET SINGLE PRODUCT
// ==========================
router.get("/:id", async (req, res) => {
  try {

    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json(product);

  } catch (err) {

    res.status(500).json({
      error: "Invalid product ID"
    });

  }
});


// ==========================
// ADD PRODUCT
// ==========================
router.post("/", async (req, res) => {
  try {

    const { name, price, description, image } = req.body;

    // validation
    if (!name || !price || !description) {
      return res.status(400).json({
        error: "name, price, and description are required"
      });
    }

    // create product
    const product = await Product.create({
      name,
      price,
      description,
      image: image || "https://via.placeholder.com/300"
    });

    res.status(201).json({
      message: "Product added successfully",
      product
    });

  } catch (err) {

    res.status(500).json({
      error: "Failed to add product"
    });

  }
});


// ==========================
// UPDATE PRODUCT
// ==========================
router.put("/:id", async (req, res) => {
  try {

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product updated successfully",
      product
    });

  } catch (err) {

    res.status(500).json({
      error: "Failed to update product"
    });

  }
});


// ==========================
// DELETE PRODUCT (ADMIN ONLY)
// ==========================
router.delete("/:id", verifyToken, isAdmin, async (req, res) => {
  try {

    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.json({
      message: "Product deleted successfully"
    });

  } catch (err) {

    res.status(500).json({
      error: "Failed to delete product"
    });

  }
});


// ==========================
// EXPORT ROUTER
// ==========================
module.exports = router;