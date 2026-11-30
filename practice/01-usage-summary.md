# Practice 1: Usage summary

Time box: 45 minutes. AI completions off. Talk out loud as you work.

## The brief, as an interviewer might give it

"Our customer service agents need to see how much energy a customer has used.
Build a small component that shows a customer's monthly electricity usage."

You are given this data shape:

```ts
type MonthlyUsage = {
  month: string // "2026-09"
  kwh: number
}
```

Sample data:

```ts
const usage: MonthlyUsage[] = [
  { month: '2026-07', kwh: 210 },
  { month: '2026-08', kwh: 195 },
  { month: '2026-09', kwh: 240 },
  { month: '2026-10', kwh: 310 },
]
```

## Before you write any code

The brief is vague on purpose. Write down the questions you would ask, then
choose sensible answers and say them out loud. For example:

- What should it show: a list, a table, a total, an average?
- Newest month first or oldest first?
- What happens with no data?
- Does the month need a readable name ("September 2026")?
- Should it flag the highest month?

## A reasonable scope for 45 minutes

1. A table of months and kWh, newest first, with readable month names.
2. A total row.
3. An empty message when there is no usage.
4. Stretch: mark the highest month in text, not by colour alone.

## Suggested order

1. `formatMonth('2026-09')` returns `'September 2026'`. Test first.
2. `sumUsage(usage)` returns the total. Test first.
3. `UsageRow` component.
4. `UsageSummary` component that puts them together. Test the empty state.

## Check yourself afterwards

- Did you write each test before the code it covers?
- Is every function under about ten lines with a name that says what it does?
- Is it a real `<table>` with `<th scope="col">` headers and a `<caption>`?
- Could a colleague reuse `formatMonth` somewhere else without changes?
- Did you say out loud what you would do with more time?
