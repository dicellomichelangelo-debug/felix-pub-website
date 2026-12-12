export function formatPrice(value) {
  return value.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })
}