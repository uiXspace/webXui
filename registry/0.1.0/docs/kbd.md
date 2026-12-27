# Kbd

Displays a key or shortcut using native keyboard semantics.

## Install

```sh
npx webxui add kbd
```

## Imports

```tsx
import { Kbd } from 'webxui/kbd'
```

## Example

```tsx
import { Kbd } from 'webxui/kbd'
import 'webxui/styles.css'

export function Example() {
  return (
    <Kbd>⌘K</Kbd>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

