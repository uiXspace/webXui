# 3D Tilt Card

Batch the most recent pointer sample into one transform write per frame.

## Install

```sh
npx webxui add tilt-card
```

## Imports

```tsx
import { TiltCard } from 'webxui/tilt-card'
```

## Example

```tsx
import { TiltCard } from 'webxui/tilt-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <TiltCard>3D Tilt Card</TiltCard>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tilt | number \| undefined | 9 |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode | 'Perspective tilt' |  |

- Preserve access to the content and controls when reduced motion is enabled.
