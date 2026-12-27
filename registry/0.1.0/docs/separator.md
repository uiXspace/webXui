# Separator

Separates adjacent regions visually and, when requested, semantically.

## Install

```sh
npx webxui add separator
```

## Imports

```tsx
import { Separator } from 'webxui/separator'
```

## Example

```tsx
import { Separator } from 'webxui/separator'
import 'webxui/styles.css'

export function Example() {
  return (
    <Separator orientation={"horizontal"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" \| undefined | 'horizontal' | Sets the divider orientation. |
| decorative | boolean \| undefined | false | Hides purely visual dividers from assistive technologies. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

