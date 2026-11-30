import { render, screen } from '@testing-library/react'
import { TariffCard } from './TariffCard'
import type { Tariff } from './types'

// A small helper so each test only states what it cares about.
function buildTariff(overrides: Partial<Tariff> = {}): Tariff {
  return {
    id: 'fixed-12',
    name: 'Fixed 12 Month',
    unitRatePence: 24.5,
    standingChargePence: 53.1,
    isGreen: false,
    ...overrides,
  }
}

describe('TariffCard', () => {
  it('shows the tariff name and prices', () => {
    render(<TariffCard tariff={buildTariff()} />)

    expect(screen.getByRole('heading', { name: 'Fixed 12 Month' })).toBeInTheDocument()
    expect(screen.getByText('24.50p per kWh')).toBeInTheDocument()
    expect(screen.getByText('53.10p per day')).toBeInTheDocument()
  })

  it('shows the renewable label for a green tariff', () => {
    render(<TariffCard tariff={buildTariff({ isGreen: true })} />)

    expect(screen.getByText('100% renewable')).toBeInTheDocument()
  })

  it('hides the renewable label for a standard tariff', () => {
    render(<TariffCard tariff={buildTariff({ isGreen: false })} />)

    // queryBy returns null when nothing is found, so use it to check absence.
    expect(screen.queryByText('100% renewable')).not.toBeInTheDocument()
  })
})
