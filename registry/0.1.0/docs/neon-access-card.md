# Neon Access Card

Generate and reveal a copyable token inside an accent-lit surface.

## Install

```sh
npx webxui add neon-access-card
```

## Imports

```tsx
import { NeonAccessCard } from 'webxui/neon-access-card'
```

## Example

```tsx
import { NeonAccessCard } from 'webxui/neon-access-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <NeonAccessCard />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Access token' |  |
| description | string \| undefined | 'Generate a shareable code.' |  |
| generate | (() => string) \| undefined | randomCode |  |
| onGenerate | ((code: string) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
