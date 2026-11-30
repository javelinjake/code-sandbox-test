import type { ReactNode } from 'react'

type TabPanelProps = {
  id: string
  tabId: string
  children: ReactNode
}

export function TabPanel({ id, tabId, children }: TabPanelProps) {
  return (
    // tabIndex 0 lets keyboard users move from the tab straight into the panel.
    <div id={id} role="tabpanel" aria-labelledby={tabId} tabIndex={0}>
      {children}
    </div>
  )
}
