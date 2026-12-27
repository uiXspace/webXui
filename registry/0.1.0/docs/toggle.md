# Toggle

Toggles a binary action using accessible pressed-button semantics.

## Install

```sh
npx webxui add toggle
```

## Imports

```tsx
import { Toggle } from 'webxui/toggle'
```

## Example

```tsx
import { Toggle } from 'webxui/toggle'
import 'webxui/styles.css'

export function Example() {
  return (
    <Toggle disabled={false}>Toggle</Toggle>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| pressed | boolean \| undefined |  | Sets the pressed state when controlled. |
| defaultPressed | boolean \| undefined | false | Supplies the initial pressed state when uncontrolled. |
| onPressedChange | ((pressed: boolean) => void) \| undefined |  | Receives the new pressed state after interaction. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined | 'button' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
