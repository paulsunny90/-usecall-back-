import React, { memo } from "react";

const Item = memo(({ item, onSelect }) => {
  console.log("Item rendered:", item);
  return <li onClick={() => onSelect(item)}>{item}</li>;
});

export default Item;
