import { TariffList } from './01-tariff-list/TariffList'
import { MeterReadingForm } from './02-meter-reading-form/MeterReadingForm'
import { Tabs } from './03-tabs/Tabs'

// Shows all three worked examples on one page so you can try them by hand,
// including with the keyboard only.
export function ExamplesPage() {
  return (
    <main>
      <h1>Worked examples</h1>

      <section aria-labelledby="tariffs-heading">
        <h2 id="tariffs-heading">1. Tariff list</h2>
        <TariffList />
      </section>

      <section aria-labelledby="reading-heading">
        <h2 id="reading-heading">2. Meter reading form</h2>
        <MeterReadingForm previousReading={1200} onSubmit={(reading) => console.log('Submitted', reading)} />
      </section>

      <section aria-labelledby="tabs-heading">
        <h2 id="tabs-heading">3. Tabs</h2>
        <Tabs
          label="Energy type"
          tabs={[
            { label: 'Electricity', content: <p>Electricity usage goes here.</p> },
            { label: 'Gas', content: <p>Gas usage goes here.</p> },
            { label: 'Solar', content: <p>Solar export goes here.</p> },
          ]}
        />
      </section>
    </main>
  )
}
