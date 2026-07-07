import { DishListItem } from "./dishListItem.jsx";

export const Menu = ({ dishlist }) => {
  return (
    <ul>
      {dishlist.map((dishlistitem) => (
        <DishListItem dishlistitem={dishlistitem} />
      ))}
    </ul>
  );
};
