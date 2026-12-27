# Pricing Tier Flip

Compare monthly and annual plan rates with animated value changes.

## Install

```sh
npx webxui add pricing-flip
```

## Imports

```tsx
import { PricingFlip } from 'webxui/pricing-flip'
```

## Example

```tsx
import { PricingFlip } from 'webxui/pricing-flip'
import 'webxui/styles.css'

export function Example() {
  return (
    <PricingFlip />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| plans | readonly PricingPlan[] \| undefined | preview |  |
| currency | string \| undefined | 'USD' |  |
| defaultAnnual | boolean \| undefined | false |  |
| annual | boolean \| undefined |  |  |
| onAnnualChange | ((annual: boolean) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
