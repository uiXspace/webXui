# Aspect Ratio

Preserve the width-to-height ratio of responsive media or preview content.

## Install

```sh
npx webxui add aspect-ratio
```

## Imports

```tsx
import { AspectRatio } from 'webxui/aspect-ratio'
```

## Example

```tsx
import { AspectRatio } from 'webxui/aspect-ratio'
import 'webxui/styles.css'

export function Example() {
  return (
    <AspectRatio>Aspect Ratio</AspectRatio>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| ratio | number \| undefined | 16 / 9 |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

