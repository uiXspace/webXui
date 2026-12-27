# Input Group

Connects an input to related text, icons, or actions.

## Install

```sh
npx webxui add input-group
```

## Imports

```tsx
import { InputGroup } from 'webxui/input-group'
```

## Example

```tsx
import { InputGroup } from 'webxui/input-group'
import 'webxui/styles.css'

export function Example() {
  return (
    <InputGroup>Input Group</InputGroup>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| prefix | ReactNode |  | Displays content before the input, such as a search icon or currency. |
| suffix | ReactNode |  | Displays content after the input, such as a unit or action. |
| input | Omit<import("/workspace/ui/node_modules/.pnpm/@types+react@19.3.4/node_modules/@types/react/index").DetailedHTMLProps<import("/workspace/ui/node_modules/.pnpm/@types+react@19.3.4/node_modules/@types/react/index").InputHTMLAttributes<HTMLInputElement>, HTMLInputElement>, "ref"> \| undefined |  | Configures the default text input when custom children are omitted. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Associate each editable control with a visible label or an accessible name.
