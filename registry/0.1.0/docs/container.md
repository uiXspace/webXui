# Container

Centers and pads a content area within the viewport.

## Install

```sh
npx webxui add container
```

## Imports

```tsx
import { Container } from 'webxui/container'
```

## Example

```tsx
import { Container } from 'webxui/container'
import 'webxui/styles.css'

export function Example() {
  return (
    <Container size={"normal"}>Container content</Container>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| size | "normal" \| "wide" \| "narrow" \| "full" \| undefined | 'normal' | Constrains the available content width. |

