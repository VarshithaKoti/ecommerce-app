const mongoose = require("mongoose");

// ======================
// PRODUCT SCHEMA
// ======================
const productSchema = new mongoose.Schema(
  {
    // 🏷️ Product Name
    name: {
      type: String,
      required: true,
      trim: true
    },

    // 💰 Price
    price: {
      type: Number,
      required: true,
      min: 0
    },

    // 📝 Description
    description: {
      type: String,
      required: true,
      trim: true
    },

    // 🖼️ Product Image
    image: {
      type: String,
      default: "https://via.placeholder.com/300"
    }
  },

  // 📅 AUTO TIMESTAMPS (createdAt, updatedAt)
  {
    timestamps: true
  }
);

// ======================
// EXPORT MODEL
// ======================
module.exports = mongoose.model("Product", productSchema);