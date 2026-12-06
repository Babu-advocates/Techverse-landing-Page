/**
 * Formats a monthly compensation figure or range in thousands (e.g. ₹8k-10k / month).
 * Accepts number or numeric string values returned by PostgreSQL NUMERIC columns.
 */
export function formatMonthlySalary(
  min?: number | string | null,
  max?: number | string | null,
  currency: string = 'INR'
): string | null {
  const minNum = min !== null && min !== undefined && min !== '' ? Number(min) : NaN;
  const maxNum = max !== null && max !== undefined && max !== '' ? Number(max) : NaN;

  if (!Number.isFinite(minNum) || minNum <= 0) return null;
  const symbol = currency === 'INR' ? '₹' : '$';

  const fmt = (val: number) => {
    if (val >= 1000) {
      const k = val / 1000;
      return `${Number.isInteger(k) ? k : Number(k.toFixed(1))}k`;
    }
    return String(val);
  };

  if (Number.isFinite(maxNum) && maxNum > minNum) {
    return `${symbol}${fmt(minNum)}-${fmt(maxNum)} / month`;
  }
  return `${symbol}${fmt(minNum)} / month`;
}
