// 24.5 -> "24.50p"
export function formatPence(pence: number): string {
  return `${pence.toFixed(2)}p`
}
