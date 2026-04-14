import { createContext, useState } from "react";
import type { foodTypes } from "../types/foodTypes/foodItemType";
import type { OrderSent } from "../modules/MenuItems/MenuPage/MenuItems";

export interface OrdersContextType {
  kartItems: Record<foodTypes["_id"], OrderSent>;
  setKartItems: React.Dispatch<
    React.SetStateAction<Record<foodTypes["_id"], OrderSent>>
  >;
};

export const OrdersContext = createContext<OrdersContextType | null>(null)

export const OrdersProvider = ({children} : {children : React.ReactNode}) => {
     //State Variables
      const [kartItems, setKartItems] = useState<
        Record<foodTypes["_id"], OrderSent>
      >({});

    return (
        <OrdersContext.Provider value={{setKartItems, kartItems}}>
            {children}
        </OrdersContext.Provider>
    )
}