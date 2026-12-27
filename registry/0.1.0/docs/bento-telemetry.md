# Asymmetric bento telemetry

Pair an interactive telemetry view with two supporting metrics.

## Install

```sh
npx webxui add bento-telemetry
```

## Imports

```tsx
import { BentoTelemetry } from 'webxui/bento-telemetry'
```

## Example

```tsx
import { BentoTelemetry } from 'webxui/bento-telemetry'
import 'webxui/styles.css'

export function Example() {
  return (
    <BentoTelemetry />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| data | readonly ChartPoint[] \| undefined |  |  |
| workflows | number \| undefined | 16 |  |
| passRate | number \| undefined | 98.4 |  |

