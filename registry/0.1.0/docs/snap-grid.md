# Snap Grid

Arrange dashboard tiles in a responsive twelve-column grid with move and resize handles.

## Install

```sh
npx webxui add snap-grid
```

## Imports

```tsx
import { SnapGrid } from 'webxui/snap-grid'
```

## Example

```tsx
import { SnapGrid } from 'webxui/snap-grid'
import 'webxui/styles.css'

export function Example() {
  return (
    <SnapGrid tiles={[{"id":"overview","title":"Workspace overview","children":"12 projects, 4 pending reviews","location":{"column":0,"row":0,"width":8,"height":2}},{"id":"team","title":"Team","children":"3 active members","location":{"column":8,"row":0,"width":4,"height":2}}]} editing />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tiles | readonly SnapTile[] |  |  |
| editing | boolean \| undefined | false |  |
| defaultLayout | Readonly<Record<string, SnapLocation>> \| undefined | {} |  |
| onLayoutChange | ((layout: Readonly<Record<string, SnapLocation>>) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
