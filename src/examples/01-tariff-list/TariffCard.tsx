import { formatPence } from './formatPence'
import type { Tariff } from './types'

type TariffCardProps = {
  tariff: Tariff
}

export function TariffCard({ tariff }: TariffCardProps) {
  return (
    <article aria-label={tariff.name}>
      <h3>{tariff.name}</h3>
      {tariff.isGreen && <p>100% renewable</p>}
      <dl>
        <dt>Unit rate</dt>
        <dd>{formatPence(tariff.unitRatePence)} per kWh</dd>
        <dt>Standing charge</dt>
        <dd>{formatPence(tariff.standingChargePence)} per day</dd>
      </dl>
    </article>
  )
}
