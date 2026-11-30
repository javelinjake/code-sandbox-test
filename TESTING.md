# Testing cheat sheet

Run `npm test`. It watches your files and re-runs on every save.

## The shape of every test

```tsx
describe('Thing being tested', () => {
  it('does something a user would recognise', async () => {
    // Arrange: set up
    const user = userEvent.setup()
    render(<Thing />)

    // Act: do what the user does
    await user.click(screen.getByRole('button', { name: 'Save' }))

    // Assert: check what the user sees
    expect(screen.getByText('Saved')).toBeInTheDocument()
  })
})
```

## Imports you will need

```tsx
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
```

`describe`, `it`, `expect` and `vi` need no import in this project.

## Finding elements

Prefer the top of this list. It matches how users and screen readers find things.

| Query | Finds |
| --- | --- |
| `getByRole('button', { name: 'Save' })` | Buttons, links, headings, tabs, checkboxes |
| `getByLabelText('Email')` | A form field by its label |
| `getByText('No results')` | Plain text |
| `getByTestId('x')` | Last resort only |

Common roles: `button`, `link`, `heading`, `textbox`, `checkbox`, `radio`,
`combobox` (a select), `list`, `listitem`, `table`, `row`, `cell`, `tab`,
`tabpanel`, `dialog`, `alert`, `status`.

## get, query or find

| Prefix | Use it when | If missing |
| --- | --- | --- |
| `getBy` | It should be there now | Throws |
| `queryBy` | Checking it is NOT there | Returns null |
| `findBy` | It appears after something async | Waits, then throws |

`findBy` needs `await`. Add `All` for several matches: `getAllByRole('listitem')`.

## Acting like a user

```tsx
const user = userEvent.setup()

await user.click(button)
await user.type(input, 'hello')
await user.clear(input)
await user.tab()
await user.keyboard('{ArrowRight}')
await user.keyboard('{Enter}')
await user.selectOptions(select, 'Gas')
```

Every `user` call needs `await`. Forgetting it is the most common mistake.

## Checking results

```tsx
expect(value).toBe(3)                    // exact value
expect(object).toEqual({ id: 1 })        // same contents
expect(value).toBeNull()
expect(list).toHaveLength(2)

expect(element).toBeInTheDocument()
expect(element).not.toBeInTheDocument()  // with queryBy
expect(element).toHaveTextContent('Hi')
expect(element).toHaveAttribute('aria-selected', 'true')
expect(element).toHaveFocus()
expect(element).toBeDisabled()
expect(input).toHaveValue('1250')
expect(input).toBeInvalid()
```

## Fake functions

```tsx
const onSubmit = vi.fn()
render(<Form onSubmit={onSubmit} />)
// ...
expect(onSubmit).toHaveBeenCalledWith(1250)
expect(onSubmit).toHaveBeenCalledTimes(1)
expect(onSubmit).not.toHaveBeenCalled()
```

## Faking a network call

```tsx
import { fetchTariffs } from './fetchTariffs'

vi.mock('./fetchTariffs')

vi.mocked(fetchTariffs).mockResolvedValue([tariff])       // success
vi.mocked(fetchTariffs).mockRejectedValue(new Error())    // failure
vi.mocked(fetchTariffs).mockReturnValue(new Promise(() => {})) // never finishes
```

## If they use Jest instead of Vitest

The tests read the same. Only the fake-function names change.

| Vitest | Jest |
| --- | --- |
| `vi.fn()` | `jest.fn()` |
| `vi.mock('./file')` | `jest.mock('./file')` |
| `vi.mocked(fn)` | `jest.mocked(fn)` |

## When a test fails

- "Unable to find role": the error prints the page. Read it for the real role or name.
- Add `screen.debug()` to print the page at that moment.
- "Found multiple elements": be more specific with `name`, or use `getAllBy`.
- Passes when it should fail: you probably forgot `await`.
