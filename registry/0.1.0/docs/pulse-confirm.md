# Pulse to Confirm

Shows a brief check mark after an action successfully completes.

## Install

```sh
npx webxui add pulse-confirm
```

## Imports

```tsx
import { PulseConfirm } from 'webxui/pulse-confirm'
```

## Example

```tsx
import { PulseConfirm } from 'webxui/pulse-confirm'
import 'webxui/styles.css'

export function Example() {
  return (
    <PulseConfirm
      variant={"link"}
      size={"sm"}
      disabled={false}
    >Pulse to Confirm</PulseConfirm>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onConfirm | (() => void \| Promise<void>) \| undefined |  | Performs the action before the confirmation animation plays. |
| onError | ((error: unknown) => void) \| undefined |  | Reports a rejected confirmation action. |
| variant | ButtonVariant \| undefined |  | Uses a semantic tone from the active theme. |
| size | ButtonSize \| undefined |  | Selects the button dimensions. |
| pill | boolean \| undefined |  | Uses the pill radius regardless of the default shape. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
