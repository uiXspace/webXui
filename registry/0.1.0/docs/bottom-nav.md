# Mobile Bottom Nav

Displays compact pill navigation with a sliding active indicator.

## Install

```sh
npx webxui add bottom-nav
```

## Imports

```tsx
import { BottomNav } from 'webxui/bottom-nav'
```

## Example

```tsx
import { BottomNav } from 'webxui/bottom-nav'
import 'webxui/styles.css'

export function Example() {
  return (
    <BottomNav items={[{"value":"overview","label":"Overview","icon":"⌂"},{"value":"activity","label":"Activity","icon":"◷"},{"value":"settings","label":"Settings","icon":"⚙"}]} defaultValue={"overview"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly NavigationChoice[] |  | Supplies the links or local navigation items. |
| value | string \| undefined |  | Sets the selected item in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial selection in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the newly activated item. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

