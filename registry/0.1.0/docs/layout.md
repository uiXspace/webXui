# Layout

Applies layout composition to a semantic HTML element or a compatible component.

## Install

```sh
npx webxui add layout
```

## Imports

```tsx
import { Box } from 'webxui/layout'
```

## Example

```tsx
import { Inline, Stack, Surface, Spacer } from 'webxui/layout'
import 'webxui/styles.css'

export function Example() {
  return (
    <Surface variant="raised">
      <Stack>
        <Inline wrap={false}>
          <strong>Team workspace</strong>
          <Spacer size="fill" />
          <span>3 members</span>
        </Inline>
        <Surface variant="muted">Project notes</Surface>
      </Stack>
    </Surface>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| as | T \| undefined |  | Replaces the rendered element to match the surrounding document semantics. |

