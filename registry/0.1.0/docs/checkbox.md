# Checkbox

Provides a native checkbox with an optional mixed state.

## Install

```sh
npx webxui add checkbox
```

## Imports

```tsx
import { Checkbox } from 'webxui/checkbox'
```

## Example

```tsx
import { Checkbox } from 'webxui/checkbox'
import 'webxui/styles.css'

export function Example() {
  return (
    <Checkbox
      label={"Enable notifications"}
      defaultChecked
      disabled={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode |  | Supplies the visible check box label. |
| indeterminate | boolean \| undefined |  | Displays a mixed state, such as a partially selected set. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
- For graphics that communicate data, include a readable label or text summary.
