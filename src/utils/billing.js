export function normalizedCardBrand(card) {
  const brand = String(card?.brand || card?.cardBrand || "").trim();
  return brand && brand.toUpperCase() !== "UNKNOWN" ? brand : "";
}

export function formatSavedCard(card) {
  const brand = normalizedCardBrand(card);
  const lastFourDigits = card?.lastFourDigits;
  return ["Cartão", brand, lastFourDigits ? `final ${lastFourDigits}` : ""]
    .filter(Boolean)
    .join(" ");
}

export function isDateBeforeToday(value) {
  if (!value) return false;
  const date = String(value).slice(0, 10);
  const today = new Date();
  const localToday = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && date < localToday;
}
