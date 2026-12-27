# Studio Planner & Reports

Schedule studio sessions and review utilization.

## Install

```sh
npx webxui add studio-planner
```

## Imports

```tsx
import { StudioPlanner } from 'webxui/studio-planner'
```

## Example

```tsx
import { StudioPlanner } from 'webxui/studio-planner'
import 'webxui/styles.css'

export function Example() {
  return (
    <StudioPlanner />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initialSessions | readonly StudioSession[] \| undefined |  |  |
| title | string \| undefined | 'Studio Planner & Reports' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
