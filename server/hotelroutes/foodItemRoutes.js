import express from "express"
import { addFoodItem, getAllFoodItem , editFoodItem} from "../controller/foodItemController.js"

const foodrouter = express.Router()

foodrouter.get("/getAllFood", getAllFoodItem)

foodrouter.put("/updateFood/:id", editFoodItem)

foodrouter.post("/addfood", addFoodItem)

export default foodrouter