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
import { Inline, Surface, Spacer } from 'webxui/layout'
import 'webxui/styles.css'

export function Example() {
  return (
    <Surface variant="raised">
      <Inline wrap={false}>
        Draft
        <Spacer size="fill" />
        Saved
      </Inline>
    </Surface>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| size | "fill" \| Space \| undefined | 'md' |  |

