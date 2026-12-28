# Chart

A keyboard-readable SVG chart whose 32-vertex shapes morph between six presentations.

## Install

```sh
npx webxui add chart
```

## Imports

```tsx
import { Chart } from 'webxui/chart'
```

## Example

```tsx
import { Chart } from 'webxui/chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <Chart label={"Weekly throughput"} mode={"bar"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| data | readonly ChartPoint[] \| undefined | sample |  |
| label | string \| undefined | 'Activity' |  |
| mode | ChartMode \| undefined |  |  |
| defaultMode | ChartMode \| undefined | 'bar' |  |
| onModeChange | ((mode: ChartMode) => void) \| undefined |  |  |
| colorMode | ChartColorMode \| undefined |  | Chooses a fixed color system. Omit it to let the chart toolbar change colors. |
| onColorModeChange | ((mode: ChartColorMode) => void) \| undefined |  |  |
| tooltipMode | ChartTooltipMode \| undefined |  | Chooses a fixed tooltip layout. Omit it to let the user change layout. |
| onTooltipModeChange | ((mode: ChartTooltipMode) => void) \| undefined |  |  |
| onDataChange | ((data: readonly ChartPoint[]) => void) \| undefined |  | Receives the new points when the user randomizes the sample data. |
| interactive | boolean \| undefined | true | Shows presentation, color, tooltip, and sample-data controls. |
| duration | number \| undefined | 220 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- For graphics that communicate data, include a readable label or text summary.
