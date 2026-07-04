import { Restaurant } from "./restaurant.jsx";

export const Restaurants = ({ restaurants }) => {
  return (
    <ul>
      {restaurants.map((restaurant) => (
        <li>
          <Restaurant restaurant={restaurant} />
        </li>
      ))}
    </ul>
  );
};
