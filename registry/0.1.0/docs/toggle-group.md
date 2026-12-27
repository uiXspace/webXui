# Toggle Group

Provides a labeled group of related pressed buttons.

## Install

```sh
npx webxui add toggle-group
```

## Imports

```tsx
import { ToggleGroup } from 'webxui/toggle-group'
```

## Example

```tsx
import { ToggleGroup } from 'webxui/toggle-group'
import 'webxui/styles.css'

export function Example() {
  return (
    <ToggleGroup
      items={[{"value":"list","label":"List"},{"value":"grid","label":"Grid"}]}
      defaultValue={["list"]}
      orientation={"horizontal"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly { value: string; label: ReactNode; disabled?: boolean; }[] |  | Supplies the toggle choices. |
| value | readonly string[] \| undefined |  | Sets the active choice keys in controlled mode. |
| defaultValue | readonly string[] \| undefined | [] | Supplies initial choice keys in uncontrolled mode. |
| onValueChange | ((values: readonly string[]) => void) \| undefined |  | Receives the updated set of selected choice keys. |
| multiple | boolean \| undefined | false | Allows multiple simultaneous choices. |
| orientation | "horizontal" \| "vertical" \| undefined |  | Arranges the toggles vertically or horizontally. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

