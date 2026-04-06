import React from "react";

type ButtonType = "button" | "submit" | "reset";

const Button = ({
  btnName,
  clickHandler,
  type = "button" as ButtonType,
}: {
  btnName: string;
  clickHandler: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: ButtonType;
}) => {
  return (
    <button type={type} onClick={clickHandler}>
      {btnName}
    </button>
  );
};

export default Button;
