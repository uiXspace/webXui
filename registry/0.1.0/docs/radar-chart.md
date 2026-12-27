# Radar Analytics

Compare profiles across a common set of metrics on radial axes.

## Install

```sh
npx webxui add radar-chart
```

## Imports

```tsx
import { RadarChart } from 'webxui/radar-chart'
```

## Example

```tsx
import { RadarChart } from 'webxui/radar-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <RadarChart label={"Radar comparison"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| axes | readonly string[] \| undefined | sampleAxes |  |
| profiles | readonly RadarProfile[] \| undefined | sampleProfiles |  |
| maximum | number \| undefined | 100 |  |
| label | string \| undefined | 'Radar comparison' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
