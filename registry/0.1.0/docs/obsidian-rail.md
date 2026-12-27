# Floating Icon Rail

Renders the reference's machined navigation rail, sliding ceramic marker, and accessible tooltips.

## Install

```sh
npx webxui add obsidian-rail
```

## Imports

```tsx
import { ObsidianRail } from 'webxui/obsidian-rail'
```

## Example

```tsx
import { ObsidianRail } from 'webxui/obsidian-rail'
import 'webxui/styles.css'

export function Example() {
  return (
    <ObsidianRail
      brand={"X"}
      items={[{"value":"overview","label":"Overview","icon":"⌂"},{"value":"activity","label":"Activity","icon":"◷"},{"value":"settings","label":"Settings","icon":"⚙"}]}
      defaultValue={"overview"}
      orientation={"vertical"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| brand | ReactNode |  | Displays the rail's brand mark. |
| items | readonly NavigationChoice[] |  | Supplies the rail's icon navigation choices. |
| value | string \| undefined |  | Sets the active item in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial active item in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the new navigation value. |
| orientation | "horizontal" \| "vertical" \| undefined | 'vertical' | Chooses the arrangement of the rail. |
| action | ReactNode |  | Supplies an optional secondary action, such as a theme toggle. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

