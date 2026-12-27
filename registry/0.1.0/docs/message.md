# Message

Compose an authored chat message with semantic content and optional copy or retry actions.

## Install

```sh
npx webxui add message
```

## Imports

```tsx
import { Message } from 'webxui/message'
```

## Example

```tsx
import { Message } from 'webxui/message'
import 'webxui/styles.css'

export function Example() {
  return (
    <Message
      author={"Sofia Park"}
      timestamp={"09:00"}
      tone={"primary"}
    >Review the component before shipping.</Message>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| author | string |  |  |
| children | ReactNode |  |  |
| avatar | ReactNode |  |  |
| tone | BubbleTone \| undefined |  |  |
| timestamp | string \| undefined |  |  |
| dateTime | string \| undefined |  |  |
| align | "start" \| "end" \| undefined | 'start' |  |
| copyText | string \| undefined |  |  |
| onCopy | (() => void) \| undefined |  |  |
| onRetry | (() => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
