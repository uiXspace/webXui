# Highlighter-Sweep Reveal

Reveal words in sequence and sweep a highlight across selected positions.

## Install

```sh
npx webxui add marker-reveal
```

## Imports

```tsx
import { MarkerReveal } from 'webxui/marker-reveal'
```

## Example

```tsx
import { MarkerReveal } from 'webxui/marker-reveal'
import 'webxui/styles.css'

export function Example() {
  return (
    <MarkerReveal />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| text | string \| undefined | 'Make the important parts easier to notice.' |  |
| highlight | readonly number[] \| undefined | [2, 3] |  |
| delay | number \| undefined | 55 |  |
| replay | boolean \| undefined | true |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
