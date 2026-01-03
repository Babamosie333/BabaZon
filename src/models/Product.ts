import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema({
  title: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
  category: { type: String, required: true },
  image: { type: String, required: true }, // URL to image
  rating: { rate: Number, count: Number }
});

export default mongoose.models.Product || mongoose.model("Product", ProductSchema);
