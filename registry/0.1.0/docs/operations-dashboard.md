# Operations Dashboard

Operations overview with selectable monitoring periods and an activity summary.

## Install

```sh
npx webxui add operations-dashboard
```

## Imports

```tsx
import { OperationsDashboard } from 'webxui/operations-dashboard'
```

## Example

```tsx
import { OperationsDashboard } from 'webxui/operations-dashboard'
import 'webxui/styles.css'

export function Example() {
  return (
    <OperationsDashboard />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Workspace overview' |  |
| periods | readonly OperationsPeriod[] \| undefined | sample |  |

