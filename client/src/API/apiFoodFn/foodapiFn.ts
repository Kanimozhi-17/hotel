import type { foodTypes } from "../../types/foodTypes/foodItemType"
import { EDIT_FOOD_ITEM, GET_ALL_FOOD_ITEMS } from "../Api"
import axiosInstance from "../apiService/clientService"

export const getAllFoodItems = async () => {
    const foodData = await axiosInstance.get(GET_ALL_FOOD_ITEMS())
    console.log(foodData?.status / 100, "foodData?.status")
    if(foodData?.status / 100 == 2){
    return foodData?.data?.data as foodTypes[]
    } else{
        return []
    }
}

export const editFoodItem = async(foodId : string, body : Partial<foodTypes>) => {
    const foodData = await axiosInstance.put(EDIT_FOOD_ITEM(foodId), body)     
    console.log(foodData, "Updates")
    return foodData?.data
}