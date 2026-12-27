# FLIP Layout Morph Grid

Reorder, filter, or resize a responsive grid with position-preserving FLIP animation.

## Install

```sh
npx webxui add flip-grid
```

## Imports

```tsx
import { FlipGrid } from 'webxui/flip-grid'
```

## Example

```tsx
import { FlipGrid } from 'webxui/flip-grid'
import 'webxui/styles.css'

export function Example() {
  return (
    <FlipGrid />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly FlipGridItem[] \| undefined | specimens |  |
| defaultColumns | 2 \| 3 \| 4 \| undefined | 3 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
