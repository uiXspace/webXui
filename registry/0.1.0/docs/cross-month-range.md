# Cross-month date range

Select and display a date range that can extend across months.

## Install

```sh
npx webxui add cross-month-range
```

## Imports

```tsx
import { CrossMonthRange } from 'webxui/cross-month-range'
```

## Example

```tsx
import { CrossMonthRange } from 'webxui/cross-month-range'
import 'webxui/styles.css'

export function Example() {
  return (
    <CrossMonthRange />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initial | DateRange \| undefined | { from: new Date(2026, 11, 28), to: new Date(2027, 0, 5) } |  |
| onSelect | ((range: DateRange \| null) => void) \| undefined |  |  |

