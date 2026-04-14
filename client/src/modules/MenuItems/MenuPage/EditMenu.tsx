import {  useState } from "react";
import { useGetFoodItem, usePostApifn } from "../Common/useGetfoodItem";
import Button from "../../../components/Button";
import NumberBox from "../../../components/NumberBox";
import { useForm } from "react-hook-form";

const EditMenu = () => {

  const method = useForm();
  const { setValue, register, handleSubmit } = method;

  const { allFood } = useGetFoodItem();

  //State Variables
  const [editItemID, setEditItemID] = useState("");
  const {mutate} = usePostApifn(() => {    setEditItemID("")})

  const editFunction = (foodId: string, price: number) => {
    setEditItemID(foodId);
    setValue("price", price);
  };

  const saveItem = (formData: any) => {
    const body = {
      price: Number(formData?.price || 0),
    };
    mutate({
      id: editItemID,
      body,
    });
  };

  return (
    <div>
      {allFood?.map((item) => (
        <form onSubmit={handleSubmit(saveItem)}>
          <div>
            <p>{item?.label}</p>
            {editItemID == item?._id ? (
              <NumberBox name="price" label="Price" register={register} />
            ) : (
              <p>₹{String(item?.price)}</p>
            )}
          </div>
          <Button
            btnName={editItemID === item?._id ? "Save" : "Edit"}
            type={editItemID === item?._id ? "submit" : "button"}
            clickHandler={(e) => {
              if(editItemID !== item?._id){
                e.preventDefault();
                editFunction(item?._id, item?.price)}}
            }
          />
        </form>
      ))}
    </div>
  );
};

export default EditMenu;
