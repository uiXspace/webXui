# Activity Heatmap

Display a density matrix with accessible selectable cells and an activity readout.

## Install

```sh
npx webxui add heatmap
```

## Imports

```tsx
import { Heatmap } from 'webxui/heatmap'
```

## Example

```tsx
import { Heatmap } from 'webxui/heatmap'
import 'webxui/styles.css'

export function Example() {
  return (
    <Heatmap label={"Activity heatmap"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| cells | readonly HeatmapCell[] \| undefined | sampleCells |  |
| columns | number \| undefined | 12 |  |
| label | string \| undefined | 'Activity heatmap' |  |
| selectedIndex | number \| null \| undefined |  |  |
| onSelect | ((cell: HeatmapCell \| null, index: number \| null) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Status changes are presented in a live region. Use short text that makes sense on its own.
