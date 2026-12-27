# Expanding Pill Search

Expand a compact search into a labeled input with live results and Escape-to-close.

## Install

```sh
npx webxui add search-expand
```

## Imports

```tsx
import { SearchExpand } from 'webxui/search-expand'
```

## Example

```tsx
import { SearchExpand } from 'webxui/search-expand'
import 'webxui/styles.css'

export function Example() {
  return (
    <SearchExpand label={"Search"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined | 'Search' |  |
| value | string \| undefined |  |  |
| onValueChange | ((value: string) => void) \| undefined |  |  |
| results | readonly string[] \| undefined | samples |  |
| onChoose | ((result: string) => void) \| undefined |  |  |
| direction | "left" \| "right" \| undefined | 'right' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
