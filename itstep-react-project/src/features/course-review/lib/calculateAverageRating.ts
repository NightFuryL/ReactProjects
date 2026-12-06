import type { Review } from "../model/types";

export function calculateAverageRating(reviews: Review[]): string {
  if (reviews.length === 0) return "5.0";
  const total = reviews.reduce((acc, r) => acc + r.rating, 0);
  return (total / reviews.length).toFixed(1);
}
