# Hourly Floor Timeline

Show a same-day resource schedule with filters and a postponable upcoming booking.

## Install

```sh
npx webxui add hourly-floor-timeline
```

## Imports

```tsx
import { HourlyFloorTimeline } from 'webxui/hourly-floor-timeline'
```

## Example

```tsx
import { HourlyFloorTimeline } from 'webxui/hourly-floor-timeline'
import 'webxui/styles.css'

export function Example() {
  return (
    <HourlyFloorTimeline />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| initialBookings | readonly FloorBooking[] \| undefined | example |  |
| fromHour | number \| undefined | 8 |  |
| toHour | number \| undefined | 18 |  |
| currentTime | number \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
