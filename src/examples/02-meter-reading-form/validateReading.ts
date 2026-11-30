// Returns an error message, or null when the reading is valid.
// A plain function with no React in it, so it is quick to test and easy to reuse.
export function validateReading(input: string, previousReading: number): string | null {
  const trimmed = input.trim()

  if (trimmed === '') {
    return 'Enter a meter reading'
  }

  if (!isWholeNumber(trimmed)) {
    return 'Use numbers only, without spaces or decimals'
  }

  if (Number(trimmed) < previousReading) {
    return `Reading must be ${previousReading} or higher`
  }

  return null
}

function isWholeNumber(text: string): boolean {
  return /^\d+$/.test(text)
}
