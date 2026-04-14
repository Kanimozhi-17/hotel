import React from "react";
import "./compStyles/TextBox.scss"

type ButtonType = "button" | "submit" | "reset";

const Button = ({
  btnName,
  clickHandler,
  type = "button" as ButtonType,
  className
}: {
  btnName: string;
  clickHandler?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: ButtonType;
  className?: string
}) => {
  return (
    <button type={type} onClick={clickHandler}  className={`button_style ${className}`}>
      {btnName}
    </button>
  );
};

export default Button;
