import { Restaurant } from "./restaurant.jsx";

export const Restaurants = ({ restaurants }) => {
  return (
    <ul>
      {restaurants.map((restaurant) => (
        <Restaurant restaurant={restaurant} />
      ))}
    </ul>
  );
};
