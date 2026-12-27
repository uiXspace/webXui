# Typography

Styles inline or block text using the shared typography scale.

## Install

```sh
npx webxui add typography
```

## Imports

```tsx
import { Text } from 'webxui/typography'
```

## Example

```tsx
import { Text } from 'webxui/typography'
import 'webxui/styles.css'

export function Example() {
  return (
    <Text variant={"body"} tone={"default"}>Use type to establish a clear hierarchy.</Text>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |
| variant | "body" \| "caption" \| "label" \| "lead" \| "mono" \| undefined | 'body' | Chooses the text hierarchy independently of the semantic element. |
| tone | "default" \| "danger" \| "muted" \| "subtle" \| "success" \| undefined | 'default' | Chooses the semantic foreground color. |

