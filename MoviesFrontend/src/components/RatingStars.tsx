import { StarIcon } from "@heroicons/react/20/solid";
import { classNames } from "../utils/styles";

export type RatingStarsProps = {
  rating: number;
};

function RatingStars({ rating }: RatingStarsProps) {
  return (
    <div className="flex items-center">
      {[0, 1, 2, 3, 4].map((star) => (
        <StarIcon
          key={star}
          aria-hidden="true"
          className={classNames(
            rating > star ? "text-yellow-400" : "text-gray-200",
            "size-5 shrink-0",
          )}
        />
      ))}
    </div>
  );
}

export default RatingStars;
