# 3D Tilt Card

Track the pointer through a perspective surface and restore it on leave.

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
| tilt | number \| undefined | 12 |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode | 'Perspective tilt' |  |

- Preserve access to the content and controls when reduced motion is enabled.
