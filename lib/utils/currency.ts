/**
 * Format a number as Indian Rupee (INR) currency
 * @param amount - The amount to format
 * @returns Formatted currency string
 */
export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a number as INR with custom options
 * @param amount - The amount to format
 * @param options - Optional Intl.NumberFormatOptions
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    ...options,
  }).format(amount);
}
