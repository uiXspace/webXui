# Code

Typesets an inline programming term or value.

## Install

```sh
npx webxui add code
```

## Imports

```tsx
import { Code } from 'webxui/code'
```

## Example

```tsx
import { Code } from 'webxui/code'
import 'webxui/styles.css'

export function Example() {
  return (
    <Code>npx webxui add calendar</Code>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

