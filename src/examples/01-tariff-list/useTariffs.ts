import { useEffect, useState } from 'react'
import { fetchTariffs } from './fetchTariffs'
import type { Tariff } from './types'

// One value that is always in exactly one of three shapes.
// This stops impossible combinations such as "loading and error at once".
export type TariffsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; tariffs: Tariff[] }

export function useTariffs(): TariffsState {
  const [state, setState] = useState<TariffsState>({ status: 'loading' })

  useEffect(() => {
    // If the component goes away before the request finishes, ignore the result.
    let isCurrent = true

    fetchTariffs()
      .then((tariffs) => {
        if (isCurrent) setState({ status: 'success', tariffs })
      })
      .catch(() => {
        if (isCurrent) setState({ status: 'error' })
      })

    return () => {
      isCurrent = false
    }
  }, [])

  return state
}
