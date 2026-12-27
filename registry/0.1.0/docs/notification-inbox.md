# Notification Inbox

Filter, acknowledge, or dismiss notifications while preserving the input item set.

## Install

```sh
npx webxui add notification-inbox
```

## Imports

```tsx
import { NotificationInbox } from 'webxui/notification-inbox'
```

## Example

```tsx
import { NotificationInbox } from 'webxui/notification-inbox'
import 'webxui/styles.css'

export function Example() {
  return (
    <NotificationInbox label={"Notifications"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| notifications | readonly NotificationItem[] \| undefined |  |  |
| defaultNotifications | readonly NotificationItem[] \| undefined | preview |  |
| onNotificationsChange | ((items: readonly NotificationItem[]) => void) \| undefined |  |  |
| label | string \| undefined | 'Notifications' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
