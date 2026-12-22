const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
const plain = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export const formatINR = (value: number) => inr.format(Math.round(value));
export const formatNumber = (value: number) => plain.format(Math.round(value));
