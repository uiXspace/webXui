# Origin-Aware Click Menu

Open a positioned menu animated from the pointer or keyboard trigger location.

## Install

```sh
npx webxui add origin-menu
```

## Imports

```tsx
import { OriginMenu } from 'webxui/origin-menu'
```

## Example

```tsx
import { OriginMenu } from 'webxui/origin-menu'
import 'webxui/styles.css'

export function Example() {
  return (
    <OriginMenu label={"Open contextual actions"}>Origin-Aware Click Menu</OriginMenu>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly MenuItem[] \| undefined | defaults |  |
| onSelect | ((value: string) => void) \| undefined |  |  |
| label | string \| undefined | 'Open contextual actions' |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
