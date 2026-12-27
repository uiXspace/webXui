# Code Container

Search, collapse, and compare plain source files inside a tonal code viewer.

## Install

```sh
npx webxui add code-container
```

## Imports

```tsx
import { CodeContainer } from 'webxui/code-container'
```

## Example

```tsx
import { CodeContainer } from 'webxui/code-container'
import 'webxui/styles.css'

export function Example() {
  return (
    <CodeContainer code={"import { Button } from 'webxui/button'\n\nexport function Save() {\n  return <Button>Save changes</Button>\n}"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initiallyVisibleLines | number \| undefined | 14 |  |
| compareWith | string \| undefined |  |  |
| code | string |  |  |
| language | string \| undefined |  |  |
| filename | string \| undefined |  |  |
| lineNumbers | boolean \| undefined |  |  |
| wrap | boolean \| undefined |  |  |
| copy | boolean \| undefined |  |  |
| highlight | Readonly<Partial<Record<number, "added" \| "removed" \| "hl">>> \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
