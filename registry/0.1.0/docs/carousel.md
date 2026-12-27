# Carousel

Shows a scroll-snap slide deck with touch, keyboard, and button navigation.

## Install

```sh
npx webxui add carousel
```

## Imports

```tsx
import { Carousel } from 'webxui/carousel'
```

## Example

```tsx
import { Carousel } from 'webxui/carousel'
import 'webxui/styles.css'

export function Example() {
  return (
    <Carousel label={"Carousel"}>Carousel</Carousel>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined | 'Carousel' | Supplies a description for the slide deck. |
| onSlideChange | ((index: number) => void) \| undefined |  | Receives the zero-based position of the visible slide. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
