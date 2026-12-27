# Calendar

Selects a single date or range in an accessible, keyboard-navigable calendar grid.

## Install

```sh
npx webxui add calendar
```

## Imports

```tsx
import { Calendar } from 'webxui/calendar'
```

## Example

```tsx
import { Calendar } from 'webxui/calendar'
import 'webxui/styles.css'

export function Example() {
  return (
    <Calendar
      defaultMonth={new Date(2026, 11, 1)}
      mode={"single"}
      hideFooter={false}
      defaultSelected={new Date(2026, 11, 19)}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| month | Date \| undefined |  | Sets the displayed month in controlled mode. |
| defaultMonth | Date \| undefined |  | Sets the initial month when no controlled month is provided. |
| onMonthChange | ((month: Date) => void) \| undefined |  | Receives the first day of a newly visible month. |
| disabled | ((date: Date) => boolean) \| undefined |  | Disables selection for any date matching the predicate. |
| min | Date \| undefined |  | Disallows dates before this day. |
| max | Date \| undefined |  | Disallows dates after this day. |
| locale | string \| undefined |  | Controls the calendar labels, weekday headings, and formatted selection. |
| weekStartsOn | 0 \| 1 \| 6 \| 2 \| 3 \| 4 \| 5 \| undefined | 0 | Chooses the first column of the week, with Sunday represented by 0. |
| hideFooter | boolean \| undefined | false | Hides the selection readout and Today/Clear actions. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| mode | "single" \| "range" \| undefined |  |  |
| selected | Date \| DateRange \| null \| undefined |  |  |
| defaultSelected | Date \| DateRange \| null \| undefined |  |  |
| onSelect | ((date: Date \| null) => void) \| ((range: DateRange \| null) => void) \| undefined |  |  |
| presets | readonly CalendarRangePreset[] \| undefined |  | Provides shortcuts to commonly selected ranges. |

- The date grid uses a roving tab stop.
- Use arrow keys to move by day or week, Home and End to move within a week, and Page Up or Page Down to move by month.
- Select a date with Enter or Space. Disabled dates cannot be selected.
