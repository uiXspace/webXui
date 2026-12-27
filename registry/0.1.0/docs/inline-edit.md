# Click-to-Edit Field

Edit a title in place. Enter commits the draft and Escape cancels it.

## Install

```sh
npx webxui add inline-edit
```

## Imports

```tsx
import { InlineEdit } from 'webxui/inline-edit'
```

## Example

```tsx
import { InlineEdit } from 'webxui/inline-edit'
import 'webxui/styles.css'

export function Example() {
  return (
    <InlineEdit label={"Edit title"} placeholder={"Untitled"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | string \| undefined |  |  |
| defaultValue | string \| undefined | 'Campaign overview' |  |
| onValueChange | ((value: string) => void) \| undefined |  |  |
| label | string \| undefined | 'Edit title' |  |
| placeholder | string \| undefined | 'Untitled' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
