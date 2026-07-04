import { MenuList } from "./menu-list.jsx";
import { Reviews } from "./reviews.jsx";

export const Restaurant = ({ restaurant }) => {
  return (
    <div>
      <h1>{restaurant.name}</h1>
      <h3>Меню</h3>
      <ul>
        <MenuList menulist={restaurant.menu} />
      </ul>
      <h3>Отзывы</h3>
      <ul>
        <Reviews reviews={restaurant.reviews} />
      </ul>
    </div>
  );
};
