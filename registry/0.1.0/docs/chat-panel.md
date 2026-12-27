# Team Home & Messages

Compose messages and switch between team channels.

## Install

```sh
npx webxui add chat-panel
```

## Imports

```tsx
import { ChatPanel } from 'webxui/chat-panel'
```

## Example

```tsx
import { ChatPanel } from 'webxui/chat-panel'
import 'webxui/styles.css'

export function Example() {
  return (
    <ChatPanel />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Team Home & Messages' |  |
| author | string \| undefined | 'You' |  |
| initialMessages | readonly ChatMessage[] \| undefined | chat |  |
| channelOptions | readonly { value: string; label: string; }[] \| undefined | channels |  |
| onSend | ((message: ChatMessage) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- Status changes are presented in a live region. Use short text that makes sense on its own.
