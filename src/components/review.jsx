export const Review = ({ review }) => {
  const {user, text, rating} = review;

  return (
    <li>
      <ul>
        <li>Пользователь: {user}</li>
        <li>Отзыв: {text}</li>
        <li>Оценка: {rating}</li>
      </ul>
    </li>
  );
};
