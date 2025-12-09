export const formatPrice = (priceInPKR: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(priceInPKR).replace('PKR', 'Rs');
};
