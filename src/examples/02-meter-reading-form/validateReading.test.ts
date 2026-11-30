import { validateReading } from './validateReading'

describe('validateReading', () => {
  const previousReading = 1200

  it('accepts a reading higher than the previous one', () => {
    expect(validateReading('1250', previousReading)).toBeNull()
  })

  it('accepts a reading equal to the previous one', () => {
    expect(validateReading('1200', previousReading)).toBeNull()
  })

  it('ignores spaces around the reading', () => {
    expect(validateReading('  1250 ', previousReading)).toBeNull()
  })

  it('rejects an empty reading', () => {
    expect(validateReading('', previousReading)).toBe('Enter a meter reading')
  })

  it('rejects a reading lower than the previous one', () => {
    expect(validateReading('1199', previousReading)).toBe('Reading must be 1200 or higher')
  })

  // it.each runs the same test once per row. Handy for lists of bad input.
  it.each(['12a4', '12.5', '-5', '1 250'])('rejects "%s" as not a whole number', (input) => {
    expect(validateReading(input, previousReading)).toBe(
      'Use numbers only, without spaces or decimals',
    )
  })
})
