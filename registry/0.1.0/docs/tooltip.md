# Tooltip

Shows a description on pointer hover or keyboard focus and dismisses it on Escape.

## Install

```sh
npx webxui add tooltip
```

## Imports

```tsx
import { Tooltip } from 'webxui/tooltip'
```

## Example

```tsx
import { Tooltip } from 'webxui/tooltip'
import 'webxui/styles.css'

export function Example() {
  return (
    <Tooltip
      children={<button type="button">Focus or hover</button>}
      content={"More information about this action."}
      side={"top"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactElement<{ 'aria-describedby'?: string; }, string \| import("/workspace/ui/node_modules/.pnpm/@types+react@19.3.4/node_modules/@types/react/index").JSXElementConstructor<any>> |  | A focusable trigger receives the tooltip's accessible description. |
| content | ReactNode |  | Supplies a short, non-interactive description. |
| side | "top" \| "bottom" \| undefined | 'top' | Selects the tooltip position. |

