import { useId, useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { getNextTabIndex } from './getNextTabIndex'
import { TabButton } from './TabButton'
import { TabPanel } from './TabPanel'

export type Tab = {
  label: string
  content: ReactNode
}

type TabsProps = {
  label: string
  tabs: Tab[]
}

export function Tabs({ label, tabs }: TabsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  const tabId = (index: number) => `${baseId}-tab-${index}`
  const panelId = (index: number) => `${baseId}-panel-${index}`

  function selectAndFocus(index: number) {
    setSelectedIndex(index)
    tabRefs.current[index]?.focus()
  }

  function handleKeyDown(event: KeyboardEvent) {
    const nextIndex = getNextTabIndex(event.key, selectedIndex, tabs.length)

    if (nextIndex !== null) {
      // Stop Home and End from scrolling the page.
      event.preventDefault()
      selectAndFocus(nextIndex)
    }
  }

  return (
    <div>
      <div role="tablist" aria-label={label}>
        {tabs.map((tab, index) => (
          <TabButton
            key={tab.label}
            ref={(element) => {
              tabRefs.current[index] = element
            }}
            id={tabId(index)}
            panelId={panelId(index)}
            label={tab.label}
            isSelected={index === selectedIndex}
            onSelect={() => setSelectedIndex(index)}
            onKeyDown={handleKeyDown}
          />
        ))}
      </div>

      <TabPanel id={panelId(selectedIndex)} tabId={tabId(selectedIndex)}>
        {tabs[selectedIndex].content}
      </TabPanel>
    </div>
  )
}
