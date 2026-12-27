# Hold to Confirm

Confirms a deliberate action only after a sustained pointer or keyboard press.

## Install

```sh
npx webxui add hold-to-confirm
```

## Imports

```tsx
import { HoldToConfirm } from 'webxui/hold-to-confirm'
```

## Example

```tsx
import { HoldToConfirm } from 'webxui/hold-to-confirm'
import 'webxui/styles.css'

export function Example() {
  return (
    <HoldToConfirm onConfirm={() => console.info('Confirmed')} variant={"primary"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onConfirm | () => void |  | Receives a deliberate hold when its duration completes. |
| duration | number \| undefined | 1100 | Sets the required hold duration in milliseconds. |
| variant | "primary" \| "danger" \| undefined | 'danger' | Sets the button's semantic tone. |
| confirmedLabel | ReactNode | 'Confirmed' | Supplies the feedback shown immediately after confirmation. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Status changes are presented in a live region. Use short text that makes sense on its own.
