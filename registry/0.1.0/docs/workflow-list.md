# Workflow Health List

Filter workflow states, show pip progress, and inspect an individual result.

## Install

```sh
npx webxui add workflow-list
```

## Imports

```tsx
import { WorkflowList } from 'webxui/workflow-list'
```

## Example

```tsx
import { WorkflowList } from 'webxui/workflow-list'
import 'webxui/styles.css'

export function Example() {
  return (
    <WorkflowList label={"Workflow health"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| workflows | readonly Workflow[] \| undefined | defaults |  |
| onInspect | ((workflow: Workflow) => void) \| undefined |  |  |
| label | string \| undefined | 'Workflow health' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
