# Alert

Provides important feedback, with assertive announcements only for errors.

## Install

```sh
npx webxui add alert
```

## Imports

```tsx
import { Alert } from 'webxui/alert'
```

## Example

```tsx
import { Alert } from 'webxui/alert'
import 'webxui/styles.css'

export function Example() {
  return (
    <Alert title={"Changes pending"} variant={"default"}>Review the configuration before continuing.</Alert>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variant | "default" \| "info" \| "good" \| "warn" \| "bad" \| undefined | 'default' | Describes the emphasis and urgency of the message. |
| title | ReactNode |  | Supplies a short visible message title. |
| onDismiss | (() => void) \| undefined |  | Adds a dismiss button whose action is controlled by the owner. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
