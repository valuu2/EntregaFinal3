import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: String,
  code: {
    type: String,
    unique: true,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  stock: {
    type: Number,
    required: true,
    default: 0
  },
  category: String,
  thumbnails: [String],
  status: {
    type: Boolean,
    default: true
  },
  owner: {
    type: String,
    default: "admin" 
  }
});

export const ProductModel = mongoose.model("products", productSchema);