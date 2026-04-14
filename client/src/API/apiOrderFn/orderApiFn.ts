import type { OrderPayload } from "../../types/orderTypes/orderTypes"
import { CREATE_ORDER } from "../Api"
import axiosInstance from "../apiService/clientService"

export const createOrderfn = async (body : OrderPayload) => {
   const orderData = await axiosInstance.post(CREATE_ORDER(), body)     
    console.log(orderData, "Updates")
    return orderData?.data
}