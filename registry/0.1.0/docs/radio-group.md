# Radio Group

Groups native radio buttons and supports the browser's arrow-key navigation.

## Install

```sh
npx webxui add radio-group
```

## Imports

```tsx
import { RadioGroup } from 'webxui/radio-group'
```

## Example

```tsx
import { RadioGroup } from 'webxui/radio-group'
import 'webxui/styles.css'

export function Example() {
  return (
    <RadioGroup
      aria-label={"Choose a plan"}
      options={[{"value":"studio","label":"Studio"},{"value":"team","label":"Team"},{"value":"enterprise","label":"Enterprise"}]}
      defaultValue={"studio"}
      name={"plan"}
      disabled={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode |  | Names the group and optionally supplies a visible legend. |
| options | readonly RadioOption[] |  | Defines radio options and their labels. |
| value | string \| undefined |  | Sets the selected value in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial selected value in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the selected radio value. |
| required | boolean \| undefined |  | Prevents form submission until one radio is selected. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
