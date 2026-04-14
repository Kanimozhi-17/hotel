import React from "react";
import "./compStyles/TextBox.scss"
import type { RegisterOptions } from "react-hook-form";

const NumberBox = ({
  name,
  label,
  register,
  numberType = "num",
  required = false
}: {
  name: string;
  label: string;
  register: any;
  numberType?: "phone" | "amount" | "num"
  required?: boolean
}) => {
  
    const rules : RegisterOptions = {}
  
    if(required){
      rules.required = `${label} is required`
    }
  const getRegexPattern = () => {
    switch(numberType){
      case "num" :
        return /^\d+$/
      case "phone" :
        return /^\d{0,10}$/
    }
  }

  console.log(getRegexPattern(), "chekcke")


  return <div className="input_group">
    <input type="text" id={name}  {...register(name, {
      onChange : (e : React.ChangeEvent<HTMLInputElement>) =>{
      const value = e.target.value;
      if(!(getRegexPattern()?.test(value))){
          e.target.value = value.slice(0, -1);
      }
    },
      pattern :{
      value : getRegexPattern(),
      message : "The Number is not valid"
    } , ...rules}
    
    )} className='text_box'/>
    <label className="label_style" htmlFor={name}>{label}</label>
    </div>
};

export default NumberBox;
