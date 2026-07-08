import { Review } from "./review.jsx";

export const Reviews = ({ reviews }) => {
  return (
    <ul>
      {reviews.map((review) => (
        <Review review={review} />
      ))}
    </ul>
  );
};
