import { Menu } from "./menu.jsx";
import { Reviews } from "./reviews.jsx";

export const Restaurant = ({ restaurant }) => {
  const { name, menu, reviews, id } = restaurant;
  return (
    <li key={id}>
      <h2>{name}</h2>
      <h3>Меню</h3>
      <Menu dishlist={menu} />
      <h3>Отзывы</h3>
      <Reviews reviews={reviews} />
    </li>
  );
};
