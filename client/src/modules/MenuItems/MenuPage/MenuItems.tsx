import { Link } from "react-router-dom";
import { useGetFoodItem } from "../Common/useGetfoodItem";
import Button from "../../../components/Button";
import type { foodTypes } from "../../../types/foodTypes/foodItemType";
import { useOrders } from "../../../Context/useOrders";
import { useState } from "react";
import "./MenuItems.scss"
import FoodOrders from "../OrderPage/FoodOrders";

export interface OrderSent {
  foodId: string;
  orderName: string;
  orderQuantity: number;
  orderPrice: number;
}

const MenuItems = () => {
  // const navigation = useNavigate()
  const { allFood } = useGetFoodItem();
  const { kartItems, setKartItems } = useOrders();
  
  //State Variable
  // const [isOwner ,setOwner] = useState(false)
  const isOwner = false
  const [orderPageShow, setOrderPage] = useState(false)
 
  const addItemtoKart = (item: foodTypes) => {
    setKartItems((prev: Record<foodTypes["_id"], OrderSent>) => ({
      ...prev,
      [item?._id]: {
        orderName: item?.label,
        orderPrice: (prev[item?._id]?.orderPrice || 0) + item?.price,
        orderQuantity: (prev[item?._id]?.orderQuantity || 0) + 1,
        foodId: item?._id,
      },
    }));
  };

  const removeItemtoKart = (item: foodTypes) => {
    const existing = kartItems[item._id];
    setKartItems((prev) => {
      // If last item → remove key
      if (existing.orderQuantity === 1) {
        const { [item._id]: _, ...rest } = prev;
        return rest;
      }
      //  Otherwise → decrease
      return {
        ...prev,
        [item._id]: {
          ...existing,
          orderQuantity: existing.orderQuantity - 1,
          orderPrice: existing.orderPrice - item.price,
        },
      };
    });
  };

  return (
    <div className="flex-row">
    <div className="layout flex_column" style={{flex:1}}>
      {isOwner && <div>
        <Link className="link" to="edit-menu">
          Edit Menu
        </Link>
      </div>}
      <div className="items_container">
      {allFood?.map((item) => (
        <div className="item_box flex_column">
          <p className="item_name">{item?.label}</p>
          <p className="amount_box">₹{String(item?.price)}</p>
          <div className="flex_container">
            {kartItems[item?._id] && (
              <>
                <Button
                  btnName="-"
                  clickHandler={() => removeItemtoKart(item)}
                  className="plus_btn"
                />
                <p>{kartItems[item?._id]?.orderQuantity}</p>
              </>
            )}
            <Button className={kartItems[item?._id] ?"plus_btn" :"add_btn"} btnName={kartItems[item?._id] ? "+": "Add"} clickHandler={() => addItemtoKart(item)} />
          </div>
        </div>
      ))}
      </div>
      {(Object.keys(kartItems)?.length > 0 && !orderPageShow) && <div className="bottom_stick flex_container">
      {Object?.values(kartItems)?.[0]?.orderName } 
      <div style={{paddingRight: "40px"}}>
      <Button btnName="Order Now" className="plus_btn"  clickHandler={()=> setOrderPage(true)}></Button>
        </div>
    </div>}
    </div>
    {orderPageShow && <FoodOrders />}
    </div>
  );
};

export default MenuItems;
