import { Ingredient } from "./ingredient.jsx";

export const Ingredients = ({ ingredients }) => {
  return (
    <ul>
      <li>
        {ingredients.map((ingredient) => (
          <Ingredient ingredient={ingredient} />
        ))}
      </li>
    </ul>
  );
};
