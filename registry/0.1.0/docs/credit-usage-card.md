# Credit Usage Meter

Show quota consumption in a sidebar-sized card with accurate readable totals.

## Install

```sh
npx webxui add credit-usage-card
```

## Imports

```tsx
import { CreditUsageCard } from 'webxui/credit-usage-card'
```

## Example

```tsx
import { CreditUsageCard } from 'webxui/credit-usage-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <CreditUsageCard label={"Credits"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| used | number \| undefined | 2840 |  |
| total | number \| undefined | 10000 |  |
| label | string \| undefined | 'Credits' |  |
| compact | boolean \| undefined | false |  |
| onUsageRequest | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
