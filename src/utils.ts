export const formatPrice = (value: number): string =>
  new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN" }).format(
    value,
  );

export const stars = (rating: number): string =>
  "★".repeat(rating) + "☆".repeat(5 - rating);
