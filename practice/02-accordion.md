# Practice 2: Accordion

Time box: 45 minutes. AI completions off. Talk out loud as you work.

## The brief, as an interviewer might give it

"We need an FAQ section for the billing page. Build an accordion component for
our design system that other teams can reuse."

## Before you write any code

Questions worth asking:

- Can more than one section be open at once?
- Should any section start open?
- Is the content plain text or anything the team wants to put in?
- Which keyboard behaviour is expected?

## A reasonable scope for 45 minutes

1. Each section has a heading containing a real `<button>`.
2. Clicking the button shows or hides that section's content.
3. Only one section open at a time. Opening one closes the other.
4. The button has `aria-expanded` and `aria-controls`. The panel has
   `role="region"` and `aria-labelledby`.
5. Stretch: an `allowMultiple` prop.

Enter and Space already work because it is a real button. Say that out loud:
choosing the right HTML element is most of accessibility.

## Suggested components

- `Accordion` owns which section is open.
- `AccordionItem` renders one heading, button and panel.

## Tests to write

- All panels are closed to begin with.
- Clicking a heading shows its content.
- Clicking it again hides the content.
- Opening a second section closes the first.
- The button reports `aria-expanded="true"` when open.
- It works with the keyboard: `user.tab()` then `user.keyboard('{Enter}')`.

## Check yourself afterwards

- Do your tests find elements by role and name, not by class or test id?
- Is the open/closed state held in one place?
- Would the props make sense to a designer reading the docs?
