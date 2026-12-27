# Textarea

Provides a multiline native text input that can be resized vertically.

## Install

```sh
npx webxui add textarea
```

## Imports

```tsx
import { Textarea } from 'webxui/textarea'
```

## Example

```tsx
import { Textarea } from 'webxui/textarea'
import 'webxui/styles.css'

export function Example() {
  return (
    <Textarea
      aria-label={"Project description"}
      rows={4}
      placeholder={"Describe your project…"}
      disabled={false}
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

- Associate each editable control with a visible label or an accessible name.
