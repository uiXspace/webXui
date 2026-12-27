# Studio Command Header

Arranges the studio brand, destinations, and frequent workspace actions in a compact header.

## Install

```sh
npx webxui add studio-navbar
```

## Imports

```tsx
import { StudioNavbar } from 'webxui/studio-navbar'
```

## Example

```tsx
import { StudioNavbar } from 'webxui/studio-navbar'
import 'webxui/styles.css'

export function Example() {
  return (
    <StudioNavbar brand={"Studio"} navigation={{"items":[{"value":"overview","label":"Overview","icon":"⌂"},{"value":"activity","label":"Activity","icon":"◷"},{"value":"settings","label":"Settings","icon":"⚙"}],"defaultValue":"overview"}} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| brand | ReactNode |  | Renders the brand name or home link. |
| subtitle | ReactNode |  | Adds optional context next to the studio name. |
| navigation | BottomNavProps |  | Configures the studio navigation links and current view. |
| onSearch | (() => void) \| undefined |  | Opens the studio search. |
| onThemeToggle | (() => void) \| undefined |  | Switches the current theme. |
| onNotifications | (() => void) \| undefined |  | Opens the notification inbox. |
| notificationCount | number \| undefined | 0 | Announces the unread notification count. |
| profile | ReactNode |  | Supplies an avatar or profile trigger. |
| action | ReactNode |  | Supplies the main action, such as creating a project. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
