import React, { memo } from "react";

const Button = memo(({ onClick, label }) => {
  console.log(`Button rendered: ${label}`);
  return <button onClick={onClick}>{label}</button>;
});

export default Button;
