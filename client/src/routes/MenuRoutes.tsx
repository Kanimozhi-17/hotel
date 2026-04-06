import { Route, Routes } from "react-router-dom"
import EditMenu from "../modules/MenuItems/EditMenu"
import MenuItems from "../modules/MenuItems/MenuItems"
import FoodOrders from "../modules/MenuItems/OrderPage/FoodOrders"
import { OrdersProvider } from "../Context/OrdersContext"

const MenuRoutes = () => {
  return (
    <OrdersProvider>
    <Routes>
        <Route index element={<MenuItems />} />
        <Route path="edit-menu" element={<EditMenu />} />
        <Route path="order" element={<FoodOrders />} />
    </Routes>
    </OrdersProvider>
  )
}

export default MenuRoutes
