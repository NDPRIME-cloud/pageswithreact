import React, { useState } from "react";

const Button = ({ text, isSubmitBtn }) => {
  const [count, setCount] = useState(0);
  return (
    <button
      className={isSubmitBtn ? "submitBtn" : "resetBtn"}
      onClick={() => setCount(count + 1)}
      type="button"

>
      {text}  {count}
    </button>
  );
};

export default Button;
