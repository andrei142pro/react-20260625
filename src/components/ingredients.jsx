import { Ingredient } from "./ingredient.jsx";

export const Ingredients = ({ ingredients }) => {
  return (
    <ul>
      {ingredients.map((ingredient) => (
        <Ingredient ingredient={ingredient} />
      ))}
    </ul>
  );
};
