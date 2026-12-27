# Atelier Workspace

Editorial workspace with projects, metrics and a usage summary.

## Install

```sh
npx webxui add atelier-workspace
```

## Imports

```tsx
import { AtelierWorkspace } from 'webxui/atelier-workspace'
```

## Example

```tsx
import { AtelierWorkspace } from 'webxui/atelier-workspace'
import 'webxui/styles.css'

export function Example() {
  return (
    <AtelierWorkspace />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| studio | string \| undefined | 'Atelier' |  |
| projects | number \| undefined | 12 |  |
| tasks | number \| undefined | 36 |  |
| creditsUsed | number \| undefined | 72 |  |

