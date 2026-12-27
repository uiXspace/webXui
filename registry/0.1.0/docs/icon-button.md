# Icon Button

Renders a square button for an icon-only action.

## Install

```sh
npx webxui add icon-button
```

## Imports

```tsx
import { IconButton } from 'webxui/icon-button'
```

## Example

```tsx
import { IconButton } from 'webxui/icon-button'
import 'webxui/styles.css'

export function Example() {
  return (
    <IconButton
      aria-label={"Add item"}
      size={"md"}
      disabled={false}
    >+</IconButton>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| aria-label | string |  | Describes the action for users who cannot see the icon. |
| variant | ButtonVariant \| undefined | 'ghost' | Uses a semantic tone from the active theme. |
| size | ButtonSize \| undefined |  | Selects the button dimensions. |
| pill | boolean \| undefined |  | Uses the pill radius regardless of the default shape. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
