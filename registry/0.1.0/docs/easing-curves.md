# Easing Curve Race

Compare timing functions across equal-length animation tracks.

## Install

```sh
npx webxui add easing-curves
```

## Imports

```tsx
import { EasingCurves } from 'webxui/easing-curves'
```

## Example

```tsx
import { EasingCurves } from 'webxui/easing-curves'
import 'webxui/styles.css'

export function Example() {
  return (
    <EasingCurves duration={730} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| curves | readonly EasingCurve[] \| undefined | defaultCurves |  |
| duration | number \| undefined | 730 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
