import { Ingredients } from "./ingredients.jsx";

export const Menu = ({ menu }) => {
  return (
    <li>
      <ul>
        <li>Блюдо: {menu.name}</li>
        <li>Цена: {menu.price}</li>
        <li>
          Состав: <Ingredients ingredients={menu.ingredients} />
        </li>
      </ul>
    </li>
  );
};
