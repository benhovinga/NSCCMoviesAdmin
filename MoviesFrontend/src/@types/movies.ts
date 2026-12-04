import type { User } from "./users";

export type Movie = {
  movieId: number;
  title: string;
  synopsis: string;
  genreId: number;
  audienceRatingId: number;
  releaseDate: string;
  director: string;
  producer: string;
  distributor: string;
  originalLanguage: string;
  posterUrl: string;
  genre: MovieGenre;
  criticReviews: CriticReview[];
};

export type MovieGenre = {
  genreId: number;
  title: string;
};

export type CriticReview = {
  criticReviewId: number;
  movieId: number;
  review: string;
  rating: number;
  isPublished: boolean;
  createdById: string;
  createdOn: string;
  user: User;
};
