# Pip Meter & Live Badges

Show progress as a machined row of filled beads and recessed dimples.

## Install

```sh
npx webxui add pip-meter
```

## Imports

```tsx
import { PipMeter } from 'webxui/pip-meter'
```

## Example

```tsx
import { PipMeter } from 'webxui/pip-meter'
import 'webxui/styles.css'

export function Example() {
  return (
    <PipMeter tone={"lime"} label={"Progress"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined | 6 |  |
| max | number \| undefined | 10 |  |
| steps | number \| undefined | 10 |  |
| tone | "lime" \| "amber" \| "coral" \| "pearl" \| undefined | 'lime' |  |
| label | string \| undefined | 'Progress' |  |

- Use the label property to identify this component in context.
