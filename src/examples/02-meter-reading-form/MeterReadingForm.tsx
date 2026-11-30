import { useState } from 'react'
import type { FormEvent } from 'react'
import { TextField } from './TextField'
import { validateReading } from './validateReading'

type MeterReadingFormProps = {
  previousReading: number
  onSubmit: (reading: number) => void
}

export function MeterReadingForm({ previousReading, onSubmit }: MeterReadingFormProps) {
  const [reading, setReading] = useState('')
  const [error, setError] = useState<string | null>(null)

  function handleSubmit(event: FormEvent) {
    event.preventDefault()

    const validationError = validateReading(reading, previousReading)
    setError(validationError)

    if (validationError === null) {
      onSubmit(Number(reading.trim()))
    }
  }

  return (
    // noValidate turns off the browser's own popups so ours are the only messages.
    <form onSubmit={handleSubmit} noValidate aria-label="Submit a meter reading">
      <TextField
        label="Meter reading"
        hint={`Your last reading was ${previousReading}`}
        value={reading}
        onChange={setReading}
        error={error}
        inputMode="numeric"
      />
      <button type="submit">Submit reading</button>
    </form>
  )
}
