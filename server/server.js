import express from "express"
import dotenv from "dotenv"
import http from "http"
dotenv.config()

import cors from "cors"
import connectDB from "./configdb/db.js"
import foodrouter from "./hotelroutes/foodItemRoutes.js"
import { initSocket } from "./apiSocket/socket.js"
import orderRouter from "./hotelroutes/orderFoodRoutes.js"

connectDB()

const app = express()
app.use(express.json())
app.use(cors({
    origin: "http://localhost:5173"
}))

const server = http.createServer(app)

const io = initSocket(server)
io.on("connection", (socket) => {
    console.log("Socket connected")
})

//Routes
app.use("/foodItems", foodrouter)
app.use("/orderfood", orderRouter)

server.listen(process.env.PORT, ()=> console.log(`Server running successfully in ${process.env.PORT}`))