# Dropdown Menu

Opens a popover of related actions with menu semantics and keyboard navigation.

## Install

```sh
npx webxui add dropdown-menu
```

## Imports

```tsx
import { DropdownMenu } from 'webxui/dropdown-menu'
```

## Example

```tsx
import { DropdownMenu } from 'webxui/dropdown-menu'
import 'webxui/styles.css'

export function Example() {
  return (
    <DropdownMenu
      trigger={"Actions"}
      items={[{"value":"edit","label":"Edit project"},{"value":"duplicate","label":"Duplicate","shortcut":"⌘D"},{"value":"archive","label":"Archive","disabled":true}]}
      label={"Actions"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| trigger | ReactNode |  | Supplies the menu trigger. |
| items | readonly MenuItem[] |  | Supplies the menu actions. |
| onSelect | ((value: string) => void) \| undefined |  | Receives an action value when selected. |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined | false | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives a visibility change. |
| label | string \| undefined | 'Actions' | Provides the menu's accessible name. |

- Use the label property to identify this component in context.
