# Pricing Card

Present the details and action for a pricing plan.

## Install

```sh
npx webxui add pricing-card
```

## Imports

```tsx
import { PricingCard } from 'webxui/pricing-card'
```

## Example

```tsx
import { PricingCard } from 'webxui/pricing-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <PricingCard />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | string \| undefined | 'Studio' |  |
| price | ReactNode | '$24' |  |
| interval | string \| undefined | 'per month' |  |
| features | readonly string[] \| undefined | ['Unlimited projects', 'Shared theme packs', 'Workspace templates'] |  |
| action | string \| undefined | 'Choose plan' |  |
| onChoose | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
