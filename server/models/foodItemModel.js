import mongoose from "mongoose";

const foodItemSchema = new mongoose.Schema({
    category: {
    type: String,
    required: true
  },
  label: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  quantity: {
    type: Number,
    required: true
  },
  timing: {
    type: String,
    required: true
  },
  isOffer: {
    type: Boolean,
    default: false
  },
  offerString: {
    type: String,
    default: null
  },
  isVeg : {
    type: Boolean,
    required: true
  }
})

const foodModel = mongoose.model("foodItems", foodItemSchema, "foodItems")

export default foodModel