# Native Select

Selects one or more values with the platform's native picker and form support.

## Install

```sh
npx webxui add native-select
```

## Imports

```tsx
import { NativeSelect } from 'webxui/native-select'
```

## Example

```tsx
import { NativeSelect } from 'webxui/native-select'
import 'webxui/styles.css'

export function Example() {
  return (
    <NativeSelect
      aria-label={"Choose a plan"}
      options={[{"value":"studio","label":"Studio"},{"value":"team","label":"Team"},{"value":"enterprise","label":"Enterprise"}]}
      defaultValue={"studio"}
      disabled={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| options | readonly SelectOption[] \| undefined |  | Supplies options. Use children for optgroups and custom option markup. |
| placeholder | string \| undefined |  | Prompts a choice in a single-select input. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the string value of the selected option. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
