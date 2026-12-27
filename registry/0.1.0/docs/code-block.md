# Code Block

Display selectable source with optional line numbers, diff highlights, and clipboard action.

## Install

```sh
npx webxui add code-block
```

## Imports

```tsx
import { CodeBlock } from 'webxui/code-block'
```

## Example

```tsx
import { CodeBlock } from 'webxui/code-block'
import 'webxui/styles.css'

export function Example() {
  return (
    <CodeBlock code={"import { Button } from 'webxui/button'\n\nexport function Save() {\n  return <Button>Save changes</Button>\n}"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| code | string |  |  |
| language | string \| undefined | 'text' |  |
| filename | string \| undefined |  |  |
| lineNumbers | boolean \| undefined | true |  |
| wrap | boolean \| undefined | false |  |
| copy | boolean \| undefined | true |  |
| highlight | Readonly<Partial<Record<number, "added" \| "removed" \| "hl">>> \| undefined |  |  |

