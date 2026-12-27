# Toast

Displays a short live notification with a progress bar and manual dismissal.

## Install

```sh
npx webxui add toast
```

## Imports

```tsx
import { Toast } from 'webxui/toast'
```

## Example

```tsx
import { useState } from 'react'
import { Toast } from 'webxui/toast'
import 'webxui/styles.css'

export function Example() {
  const [visible, setVisible] = useState(true)
  return (
    visible && <Toast
      message={"Changes saved"}
      duration={4000}
      onDismiss={() => setVisible(false)}
      tone={"default"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onDismiss | () => void |  | Receives a timeout or a user dismissal. |
| message | ReactNode |  | Supplies the feedback text or markup. |
| tone | "default" \| "info" \| "good" \| "warn" \| "bad" \| undefined | 'default' | Chooses the feedback tone. |
| duration | number \| undefined | 4000 | Sets the timeout in milliseconds. Zero keeps the toast open. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
