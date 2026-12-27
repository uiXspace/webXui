# 3D Screen Matrix Sweep

Scrub a diagonal polarity wipe across a field of miniature dashboard surfaces.

## Install

```sh
npx webxui add screen-matrix
```

## Imports

```tsx
import { ScreenMatrix } from 'webxui/screen-matrix'
```

## Example

```tsx
import { ScreenMatrix } from 'webxui/screen-matrix'
import 'webxui/styles.css'

export function Example() {
  return (
    <ScreenMatrix />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| count | number \| undefined | 30 |  |
| defaultWipe | number \| undefined | 0 |  |
| onWipeApp | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
