import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MeterReadingForm } from './MeterReadingForm'

// Renders the form and hands back the things every test needs.
function renderForm() {
  const user = userEvent.setup()
  // vi.fn() is a fake function that records how it was called. In Jest: jest.fn().
  const onSubmit = vi.fn()

  render(<MeterReadingForm previousReading={1200} onSubmit={onSubmit} />)

  const input = screen.getByLabelText('Meter reading')
  const submitButton = screen.getByRole('button', { name: 'Submit reading' })

  return { user, onSubmit, input, submitButton }
}

describe('MeterReadingForm', () => {
  it('submits a valid reading as a number', async () => {
    const { user, onSubmit, input, submitButton } = renderForm()

    await user.type(input, '1250')
    await user.click(submitButton)

    expect(onSubmit).toHaveBeenCalledWith(1250)
  })

  it('submits when the user presses Enter', async () => {
    const { user, onSubmit, input } = renderForm()

    await user.type(input, '1250{Enter}')

    expect(onSubmit).toHaveBeenCalledWith(1250)
  })

  it('shows an error and does not submit a reading that is too low', async () => {
    const { user, onSubmit, input, submitButton } = renderForm()

    await user.type(input, '900')
    await user.click(submitButton)

    expect(screen.getByRole('alert')).toHaveTextContent('Reading must be 1200 or higher')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('marks the input as invalid and links it to the error', async () => {
    const { user, input, submitButton } = renderForm()

    await user.click(submitButton)

    expect(input).toBeInvalid()
    expect(input).toHaveAccessibleDescription(/Enter a meter reading/)
  })

  it('clears the error once the reading is corrected', async () => {
    const { user, onSubmit, input, submitButton } = renderForm()

    await user.type(input, '900')
    await user.click(submitButton)
    await user.clear(input)
    await user.type(input, '1300')
    await user.click(submitButton)

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(onSubmit).toHaveBeenCalledWith(1300)
  })
})
