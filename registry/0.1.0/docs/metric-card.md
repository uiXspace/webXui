# Metric Card

Present a dashboard metric with optional trend context.

## Install

```sh
npx webxui add metric-card
```

## Imports

```tsx
import { MetricCard } from 'webxui/metric-card'
```

## Example

```tsx
import { MetricCard } from 'webxui/metric-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <MetricCard label={"Pass rate"} value={"98.4%"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string |  |  |
| value | ReactNode |  |  |
| trend | ReactNode |  |  |

- Use the label property to identify this component in context.
