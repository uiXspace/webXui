# Stacked Bar Chart

Plot stacked series in original units or as each column's percentage.

## Install

```sh
npx webxui add stacked-bar-chart
```

## Imports

```tsx
import { StackedBarChart } from 'webxui/stacked-bar-chart'
```

## Example

```tsx
import { StackedBarChart } from 'webxui/stacked-bar-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <StackedBarChart label={"Suite results"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| labels | readonly string[] \| undefined | months |  |
| label | string \| undefined | 'Suite results' |  |
| series | readonly TrendSeries[] \| undefined | previewSeries |  |
| defaultNormalized | boolean \| undefined | false |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
