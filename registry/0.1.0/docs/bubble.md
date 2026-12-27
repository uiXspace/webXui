# Bubble

Render a chat speech bubble in one of four semantic tones.

## Install

```sh
npx webxui add bubble
```

## Imports

```tsx
import { Bubble } from 'webxui/bubble'
```

## Example

```tsx
import { Bubble } from 'webxui/bubble'
import 'webxui/styles.css'

export function Example() {
  return (
    <Bubble tone={"neutral"}>Ready for review.</Bubble>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tone | BubbleTone \| undefined | 'neutral' |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

