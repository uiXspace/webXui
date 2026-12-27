# Multi-Series Analytics

Overlay multiple data series, with togglable legends and point readouts.

## Install

```sh
npx webxui add multi-series-chart
```

## Imports

```tsx
import { MultiSeriesChart } from 'webxui/multi-series-chart'
```

## Example

```tsx
import { MultiSeriesChart } from 'webxui/multi-series-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <MultiSeriesChart label={"Comparative trend"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| series | readonly TrendSeries[] \| undefined | previewSeries |  |
| labels | readonly string[] \| undefined | months |  |
| label | string \| undefined | 'Comparative trend' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
