import { Ingredients } from "./ingredients.jsx";

export const DishListItem = ({ dishlistitem }) => {
  const { name, price, ingredients } = dishlistitem;
  return (
    <li>
      <ul>
        <li>Блюдо: {name}</li>
        <li>Цена: {price}</li>
        <li>
          Состав: <Ingredients ingredients={ingredients} />
        </li>
      </ul>
    </li>
  );
};
