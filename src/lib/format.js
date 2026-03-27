export function formatCurrency(value) {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatRating(value) {
  return Number(value).toFixed(1);
}

export function sanitizeInput(value) {
  return String(value).replace(/[<>]/g, "").trim();
}

export function buildOrderNumber() {
  return `AB-${Math.floor(Date.now() / 1000).toString().slice(-8)}`;
}
