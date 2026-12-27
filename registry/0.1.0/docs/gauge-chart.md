# Gauge / Radial Meter

Display one metric on a semicircular gauge with configurable semantic zones.

## Install

```sh
npx webxui add gauge-chart
```

## Imports

```tsx
import { GaugeChart } from 'webxui/gauge-chart'
```

## Example

```tsx
import { GaugeChart } from 'webxui/gauge-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <GaugeChart label={"Release readiness"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined |  |  |
| defaultValue | number \| undefined | 72 |  |
| max | number \| undefined | 100 |  |
| label | string \| undefined | 'Release readiness' |  |
| thresholds | readonly [critical: number, warning: number] \| undefined | [40, 65] |  |
| presets | readonly number[] \| undefined | [24, 57, 83] |  |
| onValueChange | ((value: number) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
