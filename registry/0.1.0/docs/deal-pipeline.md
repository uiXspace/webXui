# CRM & Deal Pipeline

Move deals between stages and add new opportunities.

## Install

```sh
npx webxui add deal-pipeline
```

## Imports

```tsx
import { DealPipeline } from 'webxui/deal-pipeline'
```

## Example

```tsx
import { DealPipeline } from 'webxui/deal-pipeline'
import 'webxui/styles.css'

export function Example() {
  return (
    <DealPipeline />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initialDeals | readonly Deal[] \| undefined | seed |  |
| currency | string \| undefined | 'USD' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
