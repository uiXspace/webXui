# Day Capacity & Free Room

Summarize one day's booking capacity and sort team members by available hours.

## Install

```sh
npx webxui add day-capacity-widget
```

## Imports

```tsx
import { DayCapacityWidget } from 'webxui/day-capacity-widget'
```

## Example

```tsx
import { DayCapacityWidget } from 'webxui/day-capacity-widget'
import 'webxui/styles.css'

export function Example() {
  return (
    <DayCapacityWidget />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| day | string \| undefined | 'Tuesday' |  |
| people | readonly CapacityPerson[] \| undefined | team |  |
| sessions | readonly CapacitySession[] \| undefined | schedule |  |

