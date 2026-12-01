
function formatPrice(price) {
  if (typeof price !== "number" || !Number.isFinite(price)) {
    return "Price on Request";
  }

  if (price >= 10000000) {
    const crores = price / 10000000;

    return `₹${Number(crores.toFixed(2))} Cr`;
  }

  if (price >= 100000) {
    const lakhs = price / 100000;

    return `₹${Number(lakhs.toFixed(2))} Lac`;
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

export default formatPrice;
