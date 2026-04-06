import { getIO } from "../apiSocket/socket.js"
import orderModel from "../models/orderFoodModel.js"

export const createOrder = async(req, res) => {
    try{
        const allOrder = await orderModel.insertMany(req.body)
        
        const io = getIO()
        io.emit("newOrder", allOrder)

        res.status(201).json({
        message : "Ordered Successfully",
        errMsg : null,
        data : "success"
    })
    }catch(err){
        console.log("Error on Order", err)
        res.status(500).json({
            message: "Failed to Insert Food Items",
            error: err.message,
            data : "failed"
        })
    }
}