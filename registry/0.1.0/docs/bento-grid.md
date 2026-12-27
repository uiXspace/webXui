# Bento Grid

Displays an asymmetric grid of related content that adapts at narrow widths.

## Install

```sh
npx webxui add bento-grid
```

## Imports

```tsx
import { BentoGrid } from 'webxui/bento-grid'
```

## Example

```tsx
import { BentoGrid } from 'webxui/bento-grid'
import 'webxui/styles.css'

export function Example() {
  return (
    <BentoGrid tiles={[{"value":"lead","content":"Activity overview","span":"large"},{"value":"quick","content":"Quick links"},{"value":"tasks","content":"Tasks"}]} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tiles | readonly { value: string; content: ReactNode; span?: "normal" \| "wide" \| "tall" \| "large"; }[] |  | Supplies content tiles with optional larger horizontal or vertical spans. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |

