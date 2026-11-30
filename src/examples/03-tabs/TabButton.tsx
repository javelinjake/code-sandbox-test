import type { KeyboardEvent, Ref } from 'react'

type TabButtonProps = {
  id: string
  panelId: string
  label: string
  isSelected: boolean
  onSelect: () => void
  onKeyDown: (event: KeyboardEvent) => void
  ref: Ref<HTMLButtonElement>
}

export function TabButton({ id, panelId, label, isSelected, onSelect, onKeyDown, ref }: TabButtonProps) {
  return (
    <button
      ref={ref}
      id={id}
      type="button"
      role="tab"
      aria-selected={isSelected}
      aria-controls={panelId}
      // Only the selected tab is in the Tab key order. Arrow keys reach the rest.
      tabIndex={isSelected ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
    >
      {label}
    </button>
  )
}
