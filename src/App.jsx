import { restaurants } from "./mock.js";
import { Restaurants } from "./components/restaurants.jsx";

export const App = () => {
  return (
    <div>
      <Restaurants restaurants={restaurants} />
    </div>
  );
};
