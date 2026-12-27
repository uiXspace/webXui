# Sparkline KPI Strip

Render a compact scale-free SVG trend with a screen-reader-friendly label.

## Install

```sh
npx webxui add sparkline
```

## Imports

```tsx
import { Sparkline } from 'webxui/sparkline'
```

## Example

```tsx
import { Sparkline } from 'webxui/sparkline'
import 'webxui/styles.css'

export function Example() {
  return (
    <Sparkline label={"Trend"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| values | readonly number[] \| undefined | sample |  |
| label | string \| undefined | 'Trend' |  |
| color | string \| undefined | 'var(--ui-pri)' |  |
| area | boolean \| undefined | false |  |

- For graphics that communicate data, include a readable label or text summary.
