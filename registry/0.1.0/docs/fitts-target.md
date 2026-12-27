# Fitts's Law Target Tester

Compare movement time for a compact button and a large corner-aligned target.

## Install

```sh
npx webxui add fitts-target
```

## Imports

```tsx
import { FittsTarget } from 'webxui/fitts-target'
```

## Example

```tsx
import { FittsTarget } from 'webxui/fitts-target'
import 'webxui/styles.css'

export function Example() {
  return (
    <FittsTarget />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultCorner | boolean \| undefined | true |  |
| onResult | ((elapsed: number, corner: boolean) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
