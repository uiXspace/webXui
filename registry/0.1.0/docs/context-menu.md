# Context Menu

Opens contextual actions on right-click, Shift+F10, or the context-menu key.

## Install

```sh
npx webxui add context-menu
```

## Imports

```tsx
import { ContextMenu } from 'webxui/context-menu'
```

## Example

```tsx
import { ContextMenu } from 'webxui/context-menu'
import 'webxui/styles.css'

export function Example() {
  return (
    <ContextMenu items={[{"value":"edit","label":"Edit project"},{"value":"duplicate","label":"Duplicate","shortcut":"⌘D"},{"value":"archive","label":"Archive","disabled":true}]} label={"Context actions"}>Right-click or press Shift+F10</ContextMenu>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly MenuItem[] |  | Supplies actions relevant to the wrapped content. |
| onSelect | ((value: string) => void) \| undefined |  | Receives the chosen action. |
| label | string \| undefined | 'Context actions' | Supplies an accessible menu name. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Use the label property to identify this component in context.
