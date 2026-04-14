import type { OrderSent } from "../../modules/MenuItems/MenuPage/MenuItems";

export interface OrderPayload  {
  orderID: string;
  orderItems: OrderSent[];
  orderPrice: number;
  paymentMode: string;
  orderLocation: string;
  landMark: string;
  orderStatus: string;
};