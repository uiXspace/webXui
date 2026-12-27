# Spring Oscillator

Adjust spring parameters and pluck a live marker along its response curve.

## Install

```sh
npx webxui add spring-oscillator
```

## Imports

```tsx
import { SpringOscillator } from 'webxui/spring-oscillator'
```

## Example

```tsx
import { SpringOscillator } from 'webxui/spring-oscillator'
import 'webxui/styles.css'

export function Example() {
  return (
    <SpringOscillator />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| defaultStiffness | number \| undefined | 120 |  |
| defaultDamping | number \| undefined | 6 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- For graphics that communicate data, include a readable label or text summary.
- Preserve access to the content and controls when reduced motion is enabled.
