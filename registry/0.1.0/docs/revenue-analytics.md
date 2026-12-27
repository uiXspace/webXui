# Revenue & Bar Analytics

Explore revenue by period and download the underlying data.

## Install

```sh
npx webxui add revenue-analytics
```

## Imports

```tsx
import { RevenueAnalytics } from 'webxui/revenue-analytics'
```

## Example

```tsx
import { RevenueAnalytics } from 'webxui/revenue-analytics'
import 'webxui/styles.css'

export function Example() {
  return (
    <RevenueAnalytics />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Revenue & Bar Analytics' |  |
| values | readonly number[] \| undefined | fallback |  |
| currency | string \| undefined | 'USD' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
