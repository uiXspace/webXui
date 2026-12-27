# Cumulative YTD Chart

Compare monthly totals with a year-to-date area or stepped running sum.

## Install

```sh
npx webxui add cumulative-chart
```

## Imports

```tsx
import { CumulativeChart } from 'webxui/cumulative-chart'
```

## Example

```tsx
import { CumulativeChart } from 'webxui/cumulative-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <CumulativeChart />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| values | readonly number[] \| undefined | activity |  |
| target | readonly number[] \| undefined | pace |  |
| labels | readonly string[] \| undefined | months |  |
| defaultMode | CumulativeMode \| undefined | 'cumulative' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
