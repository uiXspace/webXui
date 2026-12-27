# Surface & Radius Lab

Inspect tonal surfaces and calculate concentric outer radius from inner radius plus gap.

## Install

```sh
npx webxui add surface-lab
```

## Imports

```tsx
import { SurfaceLab } from 'webxui/surface-lab'
```

## Example

```tsx
import { SurfaceLab } from 'webxui/surface-lab'
import 'webxui/styles.css'

export function Example() {
  return (
    <SurfaceLab label={"Surface lab"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultInnerRadius | number \| undefined | 12 |  |
| defaultGap | number \| undefined | 8 |  |
| label | string \| undefined | 'Surface lab' |  |

- Associate each editable control with a visible label or an accessible name.
