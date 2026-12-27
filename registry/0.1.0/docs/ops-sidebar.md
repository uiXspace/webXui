# Sectioned Workspace Sidebar

Groups workspace navigation into a persistent panel with a scrollable outline.

## Install

```sh
npx webxui add ops-sidebar
```

## Imports

```tsx
import { OpsSidebar } from 'webxui/ops-sidebar'
```

## Example

```tsx
import { OpsSidebar } from 'webxui/ops-sidebar'
import 'webxui/styles.css'

export function Example() {
  return (
    <OpsSidebar
      name={"Operations"}
      groups={[{"name":"Workspace","items":[{"value":"overview","label":"Overview","icon":"⌂"},{"value":"activity","label":"Activity","icon":"◷"},{"value":"settings","label":"Settings","icon":"⚙"}]}]}
      defaultValue={"overview"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| name | string |  | Names the workspace. |
| description | string \| undefined |  | Adds an optional workspace description. |
| mark | ReactNode |  | Supplies a compact mark for the workspace. |
| groups | readonly { name: string; items: readonly NavigationChoice[]; }[] |  | Supplies the navigation groups and their destinations. |
| value | string \| undefined |  | Sets the active navigation item in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial navigation item in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the newly activated destination. |
| footer | ReactNode |  | Supplies a profile card or other sidebar footer action. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

