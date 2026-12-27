# Combobox

Filters one or more choices and supports selection with a pointer or the arrow and Enter keys.

## Install

```sh
npx webxui add combobox
```

## Imports

```tsx
import { Combobox } from 'webxui/combobox'
```

## Example

```tsx
import { Combobox } from 'webxui/combobox'
import 'webxui/styles.css'

export function Example() {
  return (
    <Combobox
      options={[{"value":"studio","label":"Studio"},{"value":"team","label":"Team"},{"value":"enterprise","label":"Enterprise"}]}
      placeholder={"Choose a plan…"}
      multiple={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| options | readonly SelectOption[] |  | Supplies searchable choices. |
| emptyText | string \| undefined | 'No matches' | Displays a message when the search has no matches. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | HTMLInputTypeAttribute \| undefined |  |  |
| value | string \| readonly string[] \| undefined |  | Sets the selected option value when controlled. Sets the selected option values when controlled. |
| defaultValue | string \| readonly string[] \| undefined |  | Sets the initial selected value when uncontrolled. Sets the initial selected values when uncontrolled. |
| onValueChange | ((value: string) => void) \| ((value: readonly string[]) => void) \| undefined |  | Receives the option's value when a choice is made or cleared. Receives the selected option values after a change. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
