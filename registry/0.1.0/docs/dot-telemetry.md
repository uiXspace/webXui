# Dot-Matrix Telemetry Card

Inspect timed telemetry with bead, bar, and line presentations and a pauseable readout.

## Install

```sh
npx webxui add dot-telemetry
```

## Imports

```tsx
import { DotTelemetry } from 'webxui/dot-telemetry'
```

## Example

```tsx
import { DotTelemetry } from 'webxui/dot-telemetry'
import 'webxui/styles.css'

export function Example() {
  return (
    <DotTelemetry label={"Runs telemetry"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| data | readonly ChartPoint[] \| undefined | preview |  |
| label | string \| undefined | 'Runs telemetry' |  |
| autoplay | boolean \| undefined | false |  |
| interval | number \| undefined | 1550 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
