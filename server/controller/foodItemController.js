import foodModel from "../models/foodItemModel.js";

export const getAllFoodItem = async(req, res) => {
    try{
        const allFood = await foodModel.find()
        res.status(200).json({
            data : allFood,
            message : "success",
            error: null
        })
    }catch(err){
        console.log("Error on Getting food", err)
        res.status(500).json({
            error: err.message,
            message : "Failed to get food items",
            data : null
        })
    }
}

export const editFoodItem = async(req, res) => {
    try{
        const updatedItem = await foodModel.findOneAndUpdate(
            {_id : req.params.id},
            {$set : req.body},
            { returnDocument: 'after' }
        )
        res.status(200).json({
            data : updatedItem,
            message : "success",
            error : null
        })
    }catch(err){
        console.log("Error on Update", err)
        res.status(500).json({
            message: "Failed to Update Food Items",
            error: err.message,
            data : "failed"
        })
    }
}

export const addFoodItem = async(req, res) => {
    try{
    const foodItems = await foodModel.insertMany(req.body)
    res.status(201).json({
        message : "Food Items Inserted Successfully",
        errMsg : null,
        data : "success"
    })
    }catch(err){
        console.log("Error on Insert", err)
        res.status(500).json({
            message: "Failed to Insert Food Items",
            error: err.message,
            data : "failed"
        })
    }
}