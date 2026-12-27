# Error Recovery Card

Present diagnostic details and report the result of a synchronous or asynchronous retry.

## Install

```sh
npx webxui add error-recovery
```

## Imports

```tsx
import { ErrorRecovery } from 'webxui/error-recovery'
```

## Example

```tsx
import { ErrorRecovery } from 'webxui/error-recovery'
import 'webxui/styles.css'

export function Example() {
  return (
    <ErrorRecovery />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Connection interrupted' |  |
| description | string \| undefined | 'Retry when the connection is available.' |  |
| diagnostics | string \| undefined | '{"status":"offline"}' |  |
| onRetry | (() => void \| Promise<void>) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
