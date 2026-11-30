import { render, screen } from '@testing-library/react'
import { fetchTariffs } from './fetchTariffs'
import { TariffList } from './TariffList'
import type { Tariff } from './types'

// Replace the real network call with a fake we control.
// In Jest this line is jest.mock('./fetchTariffs') and works the same way.
vi.mock('./fetchTariffs')

const fixedTariff: Tariff = {
  id: 'fixed-12',
  name: 'Fixed 12 Month',
  unitRatePence: 24.5,
  standingChargePence: 53.1,
  isGreen: false,
}

const greenTariff: Tariff = {
  id: 'green-flex',
  name: 'Green Flex',
  unitRatePence: 26,
  standingChargePence: 49.9,
  isGreen: true,
}

describe('TariffList', () => {
  it('shows a loading message while the request is in flight', () => {
    // A promise that never finishes keeps the component in its loading state.
    vi.mocked(fetchTariffs).mockReturnValue(new Promise(() => {}))

    render(<TariffList />)

    expect(screen.getByRole('status')).toHaveTextContent('Loading tariffs')
  })

  it('shows each tariff once loaded', async () => {
    vi.mocked(fetchTariffs).mockResolvedValue([fixedTariff, greenTariff])

    render(<TariffList />)

    // findBy waits for the element to appear. Use it after anything async.
    expect(await screen.findByRole('heading', { name: 'Fixed 12 Month' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Green Flex' })).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(2)
  })

  it('shows an empty message when there are no tariffs', async () => {
    vi.mocked(fetchTariffs).mockResolvedValue([])

    render(<TariffList />)

    expect(await screen.findByText('No tariffs are available right now.')).toBeInTheDocument()
  })

  it('shows an error message when the request fails', async () => {
    vi.mocked(fetchTariffs).mockRejectedValue(new Error('Network down'))

    render(<TariffList />)

    expect(await screen.findByRole('alert')).toHaveTextContent('could not load tariffs')
  })
})
