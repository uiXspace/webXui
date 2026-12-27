# Scroll Area

Provides a named, keyboard-focusable area for scrolling overflowing content.

## Install

```sh
npx webxui add scroll-area
```

## Imports

```tsx
import { ScrollArea } from 'webxui/scroll-area'
```

## Example

```tsx
import { ScrollArea } from 'webxui/scroll-area'
import 'webxui/styles.css'

export function Example() {
  return (
    <ScrollArea orientation={"vertical"} size={"md"}>Scroll Area</ScrollArea>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| orientation | "horizontal" \| "vertical" \| "both" \| undefined | 'vertical' | Determines which axes can overflow and be scrolled. |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Sets a token-backed height for vertically scrollable content. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

