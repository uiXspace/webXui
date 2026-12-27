# Funnel Analytics

Compare stage-by-stage volume, first-stage share, and previous-stage retention.

## Install

```sh
npx webxui add funnel-chart
```

## Imports

```tsx
import { FunnelChart } from 'webxui/funnel-chart'
```

## Example

```tsx
import { FunnelChart } from 'webxui/funnel-chart'
import 'webxui/styles.css'

export function Example() {
  return (
    <FunnelChart label={"Release funnel"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| stages | readonly FunnelStage[] \| undefined | funnel |  |
| label | string \| undefined | 'Release funnel' |  |

- Use the label property to identify this component in context.
