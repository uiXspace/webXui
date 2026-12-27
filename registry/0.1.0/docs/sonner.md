# Sonner

Collects notifications into a single viewport shared by its descendant components.

## Install

```sh
npx webxui add sonner
```

## Imports

```tsx
import { Sonner } from 'webxui/sonner'
```

## Example

```tsx
import { Sonner } from 'webxui/sonner'
import 'webxui/styles.css'

export function Example() {
  return (
    <Sonner>Render the notification provider around your application.</Sonner>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode |  |  |

