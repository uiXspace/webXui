# Agentic AI Approval Card

Display a pending tool request and record one explicit human decision.

## Install

```sh
npx webxui add agent-approval-card
```

## Imports

```tsx
import { AgentApprovalCard } from 'webxui/agent-approval-card'
```

## Example

```tsx
import { AgentApprovalCard } from 'webxui/agent-approval-card'
import 'webxui/styles.css'

export function Example() {
  return (
    <AgentApprovalCard />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Review tool request' |  |
| description | string \| undefined | 'Confirm before running this operation.' |  |
| call | string \| undefined | 'generate_preview({ theme: "minimal-mono" })' |  |
| elapsedMs | number \| undefined |  |  |
| decision | ApprovalDecision \| null \| undefined |  |  |
| onDecision | ((decision: ApprovalDecision) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
