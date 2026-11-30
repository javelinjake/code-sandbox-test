import type { Tariff } from './types'

// The only place that knows about the network.
// Keeping it in its own file makes it easy to swap for a fake in tests.
export async function fetchTariffs(): Promise<Tariff[]> {
  const response = await fetch('/api/tariffs.json')

  if (!response.ok) {
    throw new Error('Could not load tariffs')
  }

  return response.json()
}
