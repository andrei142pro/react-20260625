export const Review = ({ review }) => {
  return (
    <li>
      <ul>
        <li>Пользователь: {review.user}</li>
        <li>Отзыв: {review.text}</li>
        <li>Оценка: {review.rating}</li>
      </ul>
    </li>
  );
};
