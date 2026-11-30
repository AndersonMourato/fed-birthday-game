export function formatBrl(value: number): string {
  const negative = value < 0;
  const cents = Math.round(Math.abs(value) * 100);
  const intPart = Math.floor(cents / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const dec = (cents % 100).toString().padStart(2, '0');
  return `${negative ? '-' : ''}R$ ${intPart},${dec}`;
}
