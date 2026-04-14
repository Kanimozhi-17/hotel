import { useOrders } from "../../../Context/useOrders";
import Button from "../../../components/Button";
import { useCreateOrder } from "../Common/useOrderItem";
import { useForm } from "react-hook-form";
import NumberBox from "../../../components/NumberBox";
import TextBox from "../../../components/TextBox";
import type { OrderPayload } from "../../../types/orderTypes/orderTypes";
import { Link } from "react-router-dom";
import "./OrdersPage.scss"

const FoodOrders = () => {
  const { kartItems,  } = useOrders();
  const { mutate } = useCreateOrder();

  const method = useForm();
  const { register, handleSubmit } = method;

  //State Variable
  // const [isOwner ,setOwner] = useState(false)
  const isOwner = false

  let totalPrice = 0
  Object?.values(kartItems)?.map((item) => totalPrice = item?.orderPrice + totalPrice)

  const orderItemBody = (formValues: any) => {
    const phoneNum = formValues?.phoneNumber
    const body : OrderPayload = {
      "orderID": String(phoneNum),
      "orderItems": Object?.values(kartItems) ,
      "orderPrice": totalPrice,
      "paymentMode": "payOnDelivery",
      "orderLocation": formValues?.address,
      "landMark": formValues?.landMark,
      "orderStatus": "pending",
    } 
    console.log(body, "body")
    mutate(body)
  }

  return (
    <form onSubmit={handleSubmit(orderItemBody)} className="layout">
      {isOwner &&<Link to="/menu/view-orders">View Orders</Link>}
      <section>
        <h5>orders</h5>

        {Object?.entries(kartItems)?.map(([_key, value]) => <div className="order_box"><p>{value?.orderName}</p><p>{value?.orderQuantity}</p><p className="amount">{value?.orderPrice}</p></div>)}
        <div className="flex_row justify_between">
        <p>Total </p>
        <p>{totalPrice}</p>
        </div>
        <div className="flex_column extra_margin" style={{gap: 20}}>
        <TextBox
          name="address"
          label="Address"
          register={register}
          required={true}
        />
        <TextBox
          name="landMark"
          label="Landmark"
          register={register}
          required
        />
        <NumberBox
          name="phoneNumber"
          label="Phone Number"
          register={register}
          numberType="phone"
          required
        />
        <Button btnName="Order Now" type="submit" ></Button>
        </div>
      </section>
    </form>
  )
}

export default FoodOrders
