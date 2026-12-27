# Menubar

Organizes related command menus with directional keyboard navigation between triggers.

## Install

```sh
npx webxui add menubar
```

## Imports

```tsx
import { Menubar } from 'webxui/menubar'
```

## Example

```tsx
import { Menubar } from 'webxui/menubar'
import 'webxui/styles.css'

export function Example() {
  return (
    <Menubar menus={[{"value":"file","label":"File","items":[{"value":"edit","label":"Edit project"},{"value":"duplicate","label":"Duplicate","shortcut":"⌘D"},{"value":"archive","label":"Archive","disabled":true}]},{"value":"edit","label":"Edit","items":[{"value":"duplicate","label":"Duplicate","shortcut":"⌘D"},{"value":"archive","label":"Archive","disabled":true}]}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| menus | readonly { value: string; label: ReactNode; items: readonly MenuItem[]; }[] |  | Groups commands under the supplied menu headings. |
| onSelect | ((value: string, menu: string) => void) \| undefined |  | Receives an action and the menu group that contained it. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
