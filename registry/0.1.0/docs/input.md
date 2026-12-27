# Input

Provides a native input compatible with labels, forms, and autocomplete.

## Install

```sh
npx webxui add input
```

## Imports

```tsx
import { Input } from 'webxui/input'
```

## Example

```tsx
import { Input } from 'webxui/input'
import 'webxui/styles.css'

export function Example() {
  return (
    <Input
      aria-label={"Email address"}
      placeholder={"you@example.com"}
      disabled={false}
      required={false}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | HTMLInputTypeAttribute \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
