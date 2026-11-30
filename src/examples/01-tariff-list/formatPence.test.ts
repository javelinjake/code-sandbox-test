import { formatPence } from './formatPence'

// The simplest kind of test: call a function, check what comes back.
describe('formatPence', () => {
  it('shows two decimal places', () => {
    expect(formatPence(24.5)).toBe('24.50p')
  })

  it('adds decimals to a whole number', () => {
    expect(formatPence(26)).toBe('26.00p')
  })

  it('rounds to the nearest hundredth', () => {
    expect(formatPence(9.756)).toBe('9.76p')
  })
})
