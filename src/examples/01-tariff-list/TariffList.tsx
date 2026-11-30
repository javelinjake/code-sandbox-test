import { StatusMessage } from './StatusMessage'
import { TariffCard } from './TariffCard'
import { useTariffs } from './useTariffs'

export function TariffList() {
  const state = useTariffs()

  if (state.status === 'loading') {
    return <StatusMessage>Loading tariffs…</StatusMessage>
  }

  if (state.status === 'error') {
    return <StatusMessage tone="error">Sorry, we could not load tariffs. Please try again.</StatusMessage>
  }

  if (state.tariffs.length === 0) {
    return <StatusMessage>No tariffs are available right now.</StatusMessage>
  }

  return (
    <ul aria-label="Available tariffs">
      {state.tariffs.map((tariff) => (
        <li key={tariff.id}>
          <TariffCard tariff={tariff} />
        </li>
      ))}
    </ul>
  )
}
