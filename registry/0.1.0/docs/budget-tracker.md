# Budget & Envelopes

Track envelope limits and add expenses to the transaction ledger.

## Install

```sh
npx webxui add budget-tracker
```

## Imports

```tsx
import { BudgetTracker } from 'webxui/budget-tracker'
```

## Example

```tsx
import { BudgetTracker } from 'webxui/budget-tracker'
import 'webxui/styles.css'

export function Example() {
  return (
    <BudgetTracker />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initialEnvelopes | readonly Envelope[] \| undefined | budgets |  |
| initialExpenses | readonly Expense[] \| undefined | ledger |  |
| currency | string \| undefined | 'USD' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
