import express from "express"
import { createOrder } from "../controller/orderFoodController.js"

const orderRouter = express.Router()

orderRouter.post("/newOrder", createOrder)

export default orderRouter