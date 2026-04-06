const BASEURL = "http://localhost:5000/"

//Food Items
export const GET_ALL_FOOD_ITEMS = () => "foodItems/getAllFood"

export const EDIT_FOOD_ITEM = (foodId : string) => `foodItems/updateFood/${foodId}`