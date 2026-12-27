# Activity Summary

Summarize current workload and recent activity.

## Install

```sh
npx webxui add activity-summary
```

## Imports

```tsx
import { ActivitySummary } from 'webxui/activity-summary'
```

## Example

```tsx
import { ActivitySummary } from 'webxui/activity-summary'
import 'webxui/styles.css'

export function Example() {
  return (
    <ActivitySummary />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Recent activity' |  |
| events | readonly TimelineEvent[] \| undefined |  |  |

