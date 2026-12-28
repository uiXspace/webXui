# Stroke Signature Draw

Animate a full SVG stroke and replay it at an adjustable speed.

## Install

```sh
npx webxui add stroke-signature
```

## Imports

```tsx
import { StrokeSignature } from 'webxui/stroke-signature'
```

## Example

```tsx
import { StrokeSignature } from 'webxui/stroke-signature'
import 'webxui/styles.css'

export function Example() {
  return (
    <StrokeSignature label={"Signature stroke"} duration={260} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| path | string \| undefined | sample |  |
| label | string \| undefined | 'Signature stroke' |  |
| viewBox | string \| undefined | '0 0 220 90' |  |
| duration | number \| undefined | 260 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- For graphics that communicate data, include a readable label or text summary.
- Preserve access to the content and controls when reduced motion is enabled.
