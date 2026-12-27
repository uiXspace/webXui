# Switch

Controls a binary setting using native form behavior and switch semantics.

## Install

```sh
npx webxui add switch
```

## Imports

```tsx
import { Switch } from 'webxui/switch'
```

## Example

```tsx
import { Switch } from 'webxui/switch'
import 'webxui/styles.css'

export function Example() {
  return (
    <Switch
      label={"Enable notifications"}
      defaultChecked
      disabled={false}
      size={"md"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | ReactNode |  | Adds a visible label to the switch. |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Chooses a switch track size. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
