# Floating Undo Pill Bar

Offer a timed, focus-pauseable undo action after a reversible change.

## Install

```sh
npx webxui add undo-toast-bar
```

## Imports

```tsx
import { UndoToastBar } from 'webxui/undo-toast-bar'
```

## Example

```tsx
import { useState } from 'react'
import { UndoToastBar } from 'webxui/undo-toast-bar'
import 'webxui/styles.css'

export function Example() {
  const [visible, setVisible] = useState(true)
  return (
    visible && <UndoToastBar
      message={"Item archived"}
      duration={4600}
      onUndo={() => console.info('Action completed')}
      onDismiss={() => setVisible(false)}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| message | ReactNode | 'Change saved' |  |
| duration | number \| undefined | 4600 |  |
| onUndo | () => void |  |  |
| onDismiss | () => void |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
