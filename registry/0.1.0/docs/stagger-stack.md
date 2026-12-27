# Staggered Blur Stack

Reveal a list of rows in order using blur and vertical settle.

## Install

```sh
npx webxui add stagger-stack
```

## Imports

```tsx
import { StaggerStack } from 'webxui/stagger-stack'
```

## Example

```tsx
import { StaggerStack } from 'webxui/stagger-stack'
import 'webxui/styles.css'

export function Example() {
  return (
    <StaggerStack />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly ReactNode[] \| undefined | defaults |  |
| delay | number \| undefined | 80 |  |
| replay | boolean \| undefined | true |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
