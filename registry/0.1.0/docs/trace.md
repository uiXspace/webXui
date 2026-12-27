# Trace

Inspect tool-call status and independently expand each execution payload.

## Install

```sh
npx webxui add trace
```

## Imports

```tsx
import { Trace } from 'webxui/trace'
```

## Example

```tsx
import { Trace } from 'webxui/trace'
import 'webxui/styles.css'

export function Example() {
  return (
    <Trace label={"Execution trace"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| steps | readonly TraceStep[] \| undefined | previewSteps |  |
| label | string \| undefined | 'Execution trace' |  |
| defaultExpanded | readonly string[] \| undefined | [] |  |

- Use the label property to identify this component in context.
