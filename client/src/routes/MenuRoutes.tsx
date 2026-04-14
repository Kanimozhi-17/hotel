import { Route, Routes } from "react-router-dom"
import EditMenu from "../modules/MenuItems/MenuPage/EditMenu"
import MenuItems from "../modules/MenuItems/MenuPage/MenuItems"
import FoodOrders from "../modules/MenuItems/OrderPage/FoodOrders"
import { OrdersProvider } from "../Context/OrdersContext"
import ViewOrders from "../modules/MenuItems/OrderPage/ViewOrders"

const MenuRoutes = () => {
  return (
    <OrdersProvider>
    <Routes>
        <Route index element={<MenuItems />} />
        <Route path="edit-menu" element={<EditMenu />} />
        <Route path="order" element={<FoodOrders />} />
        <Route path="view-orders"element={<ViewOrders/>} />
    </Routes>
    </OrdersProvider>
  )
}

export default MenuRoutes
