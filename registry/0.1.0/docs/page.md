# Page

Establishes a page's main landmark and fluid content boundaries.

## Install

```sh
npx webxui add page
```

## Imports

```tsx
import { Page } from 'webxui/page'
```

## Example

```tsx
import { Page } from 'webxui/page'
import 'webxui/styles.css'

export function Example() {
  return (
    <Page size={"normal"}>Page content</Page>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| size | "normal" \| "wide" \| "narrow" \| "full" \| undefined | 'normal' | Constrains the available content width. |

