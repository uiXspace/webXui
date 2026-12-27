# Menu List

Renders keyboard-navigable actions inside a menu container.

## Install

```sh
npx webxui add menu-list
```

## Imports

```tsx
import { MenuList } from 'webxui/menu-list'
```

## Example

```tsx
import { MenuList } from 'webxui/menu-list'
import 'webxui/styles.css'

export function Example() {
  return (
    <MenuList items={[{"value":"edit","label":"Edit project"},{"value":"duplicate","label":"Duplicate","shortcut":"⌘D"},{"value":"archive","label":"Archive","disabled":true}]} onSelect={(value) => console.info(value)} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly MenuItem[] |  |  |
| onSelect | (value: string) => void |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
