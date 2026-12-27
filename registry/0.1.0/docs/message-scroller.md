# Message Scroller

A contained chat log that follows new messages while its reader is at the bottom.

## Install

```sh
npx webxui add message-scroller
```

## Imports

```tsx
import { MessageScroller } from 'webxui/message-scroller'
```

## Example

```tsx
import { MessageScroller } from 'webxui/message-scroller'
import 'webxui/styles.css'

export function Example() {
  return (
    <MessageScroller label={"Conversation"} size={"regular"}>Plan a component composition here.</MessageScroller>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode |  |  |
| label | string \| undefined | 'Conversation' |  |
| size | "tall" \| "regular" \| undefined | 'regular' |  |
| followLatest | boolean \| undefined | true |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
