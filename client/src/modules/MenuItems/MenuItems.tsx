import { Link, useNavigate } from "react-router-dom";
import { useGetFoodItem } from "./Common/useGetfoodItem";
import Button from "../../components/Button";
import type { foodTypes } from "../../types/foodTypes/foodItemType";
import { useOrders } from "../../Context/useOrders";

export interface OrderSent {
  foodId: string;
  orderName: string;
  orderQuantity: number;
  orderPrice: number;
}

const MenuItems = () => {
  const navigation = useNavigate()
  const { allFood, isFetching } = useGetFoodItem();
  
  const { kartItems, setKartItems } = useOrders();
  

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
    <div>
      <div>
        <Link className="link" to="edit-menu">
          Edit Menu
        </Link>
      </div>
      {allFood?.map((item) => (
        <div>
          <p>{item?.label}</p>
          <p>₹{String(item?.price)}</p>
          <div>
            {kartItems[item?._id] && (
              <>
                <Button
                  btnName="-"
                  clickHandler={() => removeItemtoKart(item)}
                />
                <p>{kartItems[item?._id]?.orderQuantity}</p>
              </>
            )}
            <Button btnName="+" clickHandler={() => addItemtoKart(item)} />
          </div>
        </div>
      ))}
      {Object.keys(kartItems)?.length > 0 && <div>
      {Object?.values(kartItems)?.[0]?.orderName } 
      <Button btnName="->" clickHandler={()=> navigation("order")}></Button>
    </div>}
</div>
  );
};

export default MenuItems;
