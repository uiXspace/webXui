# Infinite Marquee

Loop repeated, noninteractive display content with pause and direction controls.

## Install

```sh
npx webxui add marquee
```

## Imports

```tsx
import { Marquee } from 'webxui/marquee'
```

## Example

```tsx
import { Marquee } from 'webxui/marquee'
import 'webxui/styles.css'

export function Example() {
  return (
    <Marquee label={"Highlights"}>Infinite Marquee</Marquee>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | ['Design tokens', 'React', 'TypeScript', 'Motion', 'Open source'].map((word) => (     <span key={word}>{word}</span>   )) |  |
| label | string \| undefined | 'Highlights' |  |
| speed | number \| undefined | 22 |  |
| reverse | boolean \| undefined | false |  |
| dual | boolean \| undefined | true |  |
| controls | boolean \| undefined | true |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
