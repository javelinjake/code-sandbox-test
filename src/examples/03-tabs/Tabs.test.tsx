import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Tabs } from './Tabs'
import type { Tab } from './Tabs'

const tabs: Tab[] = [
  { label: 'Electricity', content: <p>Electricity usage</p> },
  { label: 'Gas', content: <p>Gas usage</p> },
  { label: 'Solar', content: <p>Solar export</p> },
]

function renderTabs() {
  const user = userEvent.setup()
  render(<Tabs label="Energy type" tabs={tabs} />)
  return { user }
}

describe('Tabs', () => {
  it('selects the first tab and shows its panel to begin with', () => {
    renderTabs()

    expect(screen.getByRole('tab', { name: 'Electricity' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Electricity usage')
  })

  it('shows a different panel when its tab is clicked', async () => {
    const { user } = renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Gas' }))

    expect(screen.getByRole('tab', { name: 'Gas' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByRole('tab', { name: 'Electricity' })).toHaveAttribute('aria-selected', 'false')
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Gas usage')
  })

  it('names the panel after the selected tab', async () => {
    const { user } = renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Solar' }))

    expect(screen.getByRole('tabpanel', { name: 'Solar' })).toBeInTheDocument()
  })

  it('moves to the next tab with the right arrow key', async () => {
    const { user } = renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Electricity' }))
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Gas' })).toHaveFocus()
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Gas usage')
  })

  it('wraps from the first tab to the last with the left arrow key', async () => {
    const { user } = renderTabs()

    await user.click(screen.getByRole('tab', { name: 'Electricity' }))
    await user.keyboard('{ArrowLeft}')

    expect(screen.getByRole('tab', { name: 'Solar' })).toHaveFocus()
  })

  it('keeps only the selected tab in the Tab key order', async () => {
    const { user } = renderTabs()

    // First Tab press lands on the selected tab, the second skips the other tabs.
    await user.tab()
    expect(screen.getByRole('tab', { name: 'Electricity' })).toHaveFocus()

    await user.tab()
    expect(screen.getByRole('tabpanel')).toHaveFocus()
  })
})
