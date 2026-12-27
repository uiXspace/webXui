# Navigation Item

Renders a navigation link when it has a destination or a pressed button when it changes local state.

## Install

```sh
npx webxui add navigation-item
```

## Imports

```tsx
import { NavigationItem } from 'webxui/navigation-item'
```

## Example

```tsx
import { NavigationItem } from 'webxui/navigation-item'
import 'webxui/styles.css'

export function Example() {
  return (
    <NavigationItem item={{"value":"overview","label":"Overview","icon":"⌂"}} active />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| item | NavigationChoice |  | Supplies a destination or selectable navigation choice. |
| active | boolean \| undefined |  | Marks the current navigation item. |
| onSelect | ((value: string) => void) \| undefined |  | Receives the activated choice. |
| showLabel | boolean \| undefined | true | Allows icon-only display while keeping a name for assistive technologies. |
| className | string \| undefined |  | Supplies the containing component's item variant. |
| aria-describedby | string \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Give links a descriptive destination name and retain visible keyboard focus.
