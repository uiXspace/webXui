# Tag / Chip Input

Add labels with Enter, comma or the add action and remove them using the pills.

## Install

```sh
npx webxui add tag-input
```

## Imports

```tsx
import { TagInput } from 'webxui/tag-input'
```

## Example

```tsx
import { TagInput } from 'webxui/tag-input'
import 'webxui/styles.css'

export function Example() {
  return (
    <TagInput label={"Tags"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | readonly string[] \| undefined |  |  |
| defaultValue | readonly string[] \| undefined | ['Design', 'Review'] |  |
| onValueChange | ((value: readonly string[]) => void) \| undefined |  |  |
| label | string \| undefined | 'Tags' |  |
| maxTags | number \| undefined | 20 |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
