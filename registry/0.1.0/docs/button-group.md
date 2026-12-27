# Button Group

Groups related actions while preserving each button's native behavior.

## Install

```sh
npx webxui add button-group
```

## Imports

```tsx
import { ButtonGroup } from 'webxui/button-group'
```

## Example

```tsx
import { ButtonGroup } from 'webxui/button-group'
import 'webxui/styles.css'

export function Example() {
  return (
    <ButtonGroup orientation={"horizontal"}>Button Group</ButtonGroup>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" \| undefined | 'horizontal' | Arranges the buttons in a row or column. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

