import { getNextTabIndex } from './getNextTabIndex'

describe('getNextTabIndex', () => {
  const tabCount = 3

  it('moves right to the next tab', () => {
    expect(getNextTabIndex('ArrowRight', 0, tabCount)).toBe(1)
  })

  it('wraps from the last tab to the first', () => {
    expect(getNextTabIndex('ArrowRight', 2, tabCount)).toBe(0)
  })

  it('moves left to the previous tab', () => {
    expect(getNextTabIndex('ArrowLeft', 1, tabCount)).toBe(0)
  })

  it('wraps from the first tab to the last', () => {
    expect(getNextTabIndex('ArrowLeft', 0, tabCount)).toBe(2)
  })

  it('jumps to the first tab on Home', () => {
    expect(getNextTabIndex('Home', 2, tabCount)).toBe(0)
  })

  it('jumps to the last tab on End', () => {
    expect(getNextTabIndex('End', 0, tabCount)).toBe(2)
  })

  it('ignores other keys', () => {
    expect(getNextTabIndex('a', 0, tabCount)).toBeNull()
  })
})
