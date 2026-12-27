# Expand Same Element (FLIP)

Expand tonal content with a FLIP layout transition and semantic disclosure.

## Install

```sh
npx webxui add flip-expand
```

## Imports

```tsx
import { FlipExpand } from 'webxui/flip-expand'
```

## Example

```tsx
import { FlipExpand } from 'webxui/flip-expand'
import 'webxui/styles.css'

export function Example() {
  return (
    <FlipExpand>Expand Same Element (FLIP)</FlipExpand>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode | 'Project details' |  |
| children | ReactNode | 'See scope, dates, and next steps.' |  |
| defaultExpanded | boolean \| undefined | false |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
