# Dual-Line Spline & Capsule Bars

Show a paired trend and weekly volume series, optionally limited to the latest six weeks.

## Install

```sh
npx webxui add spline-bar-pair
```

## Imports

```tsx
import { SplineBarPair } from 'webxui/spline-bar-pair'
```

## Example

```tsx
import { SplineBarPair } from 'webxui/spline-bar-pair'
import 'webxui/styles.css'

export function Example() {
  return (
    <SplineBarPair label={"Weekly analytics"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| labels | readonly string[] \| undefined | weeks |  |
| trend | readonly TrendSeries[] \| undefined | sampleTrend |  |
| volume | readonly number[] \| undefined | sampleVolume |  |
| label | string \| undefined | 'Weekly analytics' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
