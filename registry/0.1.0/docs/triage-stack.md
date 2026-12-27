# Approval Triage Queue

Review pending approvals and undo the latest decision during its grace period.

## Install

```sh
npx webxui add triage-stack
```

## Imports

```tsx
import { TriageStack } from 'webxui/triage-stack'
```

## Example

```tsx
import { TriageStack } from 'webxui/triage-stack'
import 'webxui/styles.css'

export function Example() {
  return (
    <TriageStack label={"Approval triage"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly TriageItem[] \| undefined | sample |  |
| label | string \| undefined | 'Approval triage' |  |
| onDecision | ((id: string, decision: TriageDecision) => void) \| undefined |  |  |
| onUndo | ((id: string, decision: TriageDecision) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
