# Spacer

Adds deliberate spacing inside a flex layout or fills its remaining space.

## Install

```sh
npx webxui add spacer
```

## Imports

```tsx
import { Spacer } from 'webxui/spacer'
```

## Example

```tsx
import { Spacer } from 'webxui/spacer'
import 'webxui/styles.css'

export function Example() {
  return (
    <Spacer size={"md"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | "fill" \| Space \| undefined | 'md' |  |

