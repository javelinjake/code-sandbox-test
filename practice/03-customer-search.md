# Practice 3: Customer search

Time box: 45 minutes. AI completions off. Talk out loud as you work.

## The brief, as an interviewer might give it

"Agents need to find a customer quickly. Build a search box that filters a list
of customers as the agent types."

Data shape:

```ts
type Customer = {
  id: string
  name: string
  accountNumber: string
  postcode: string
}
```

Assume a function `fetchCustomers(): Promise<Customer[]>` that you write
yourself and fake in tests, the same way example 1 does.

## Before you write any code

Questions worth asking:

- Which fields does the search match: name only, or account number and postcode too?
- Is the list small enough to filter in the browser, or does the server search?
- Is matching case sensitive?
- What does the agent see when nothing matches?

## A reasonable scope for 45 minutes

1. Load the customers, with loading and error states.
2. A labelled search input.
3. Filter by name or account number, ignoring case.
4. A "No customers match" message.
5. Announce the number of results to screen readers with `role="status"`.
6. Stretch: say how you would handle 50,000 customers (search on the server,
   debounce the input, cancel stale requests). Saying it is enough.

## Suggested pieces

- `matchesSearch(customer, searchText)` pure function. Test it first, hard.
- `useCustomers()` hook, copied in shape from `useTariffs`.
- `SearchField`, `CustomerList`, `CustomerRow` components.
- `CustomerSearch` puts them together.

## Tests to write

- `matchesSearch` for name, account number, case, empty search text, no match.
- All customers show once loaded.
- Typing narrows the list.
- The empty message shows when nothing matches.
- The error message shows when loading fails.

## Check yourself afterwards

- Is the filter logic outside the component, so it is tested without rendering?
- Did you resist adding sorting, paging or highlighting that nobody asked for?
