# Activity Timeline

Render an ordered audit feed with optional expandable event details.

## Install

```sh
npx webxui add timeline
```

## Imports

```tsx
import { Timeline } from 'webxui/timeline'
```

## Example

```tsx
import { Timeline } from 'webxui/timeline'
import 'webxui/styles.css'

export function Example() {
  return (
    <Timeline label={"Timeline"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| events | readonly TimelineEvent[] \| undefined | sample |  |
| label | string \| undefined | 'Timeline' |  |

- Use the label property to identify this component in context.
