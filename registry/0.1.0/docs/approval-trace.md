# Agentic AI approval trace

Pair an execution trace with a human approval step and update the trace on review.

## Install

```sh
npx webxui add approval-trace
```

## Imports

```tsx
import { ApprovalTrace } from 'webxui/approval-trace'
```

## Example

```tsx
import { ApprovalTrace } from 'webxui/approval-trace'
import 'webxui/styles.css'

export function Example() {
  return (
    <ApprovalTrace />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Review agent request' |  |
| operation | string \| undefined | sampleOperation |  |
| call | string \| undefined |  |  |
| steps | readonly TraceStep[] \| undefined | preparation |  |
| onDecision | ((decision: ApprovalDecision) => void) \| undefined |  |  |

