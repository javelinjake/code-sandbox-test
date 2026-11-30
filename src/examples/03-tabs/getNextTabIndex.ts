// Works out which tab should get focus after a key press.
// Returns null when the key is not one the tabs care about.
export function getNextTabIndex(key: string, currentIndex: number, tabCount: number): number | null {
  const lastIndex = tabCount - 1

  switch (key) {
    case 'ArrowRight':
      return currentIndex === lastIndex ? 0 : currentIndex + 1
    case 'ArrowLeft':
      return currentIndex === 0 ? lastIndex : currentIndex - 1
    case 'Home':
      return 0
    case 'End':
      return lastIndex
    default:
      return null
  }
}
