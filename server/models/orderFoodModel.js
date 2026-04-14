import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  orderID: { type: String, required: true },
  orderItems: { type: Array, required: true },
  orderPrice: { type: Number, required: true },
  paymentMode: { type: String, required: true },
  orderLocation: { type: String, required: true },
  landMark : {type: String, required: true},
  orderStatus: { type: String, required: true },
});

const orderModel = mongoose.model("foodOrders", orderSchema, "foodOrders")

export default orderModel