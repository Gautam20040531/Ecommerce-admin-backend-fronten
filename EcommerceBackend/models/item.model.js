const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      required: true,
    },
    description: String,

    images: [
      {
        url: { type: String, required: true },
        alt: { type: String },
      },
    ],

    price: {
      mrp: { type: Number, required: true },
      sellingPrice: { type: Number, required: true },
      discountPercent: { type: Number, default: 0 },
    },

    unit: {
      quantity: { type: Number, required: true },
      unitType: {
        type: String,
        enum: ["g", "kg", "ml", "l", "pack", "pcs"],
        required: true,
      },
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
    },

    isAvailable: {
      type: Boolean,
      default: true,
    },

    rating: {
      average: { type: Number, default: 0 },
      totalReviews: { type: Number, default: 0 },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
