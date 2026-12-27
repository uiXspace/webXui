# Date Picker

Opens a calendar popover for a date or range and optionally submits the local dates with a form.

## Install

```sh
npx webxui add date-picker
```

## Imports

```tsx
import { DatePicker } from 'webxui/date-picker'
```

## Example

```tsx
import { DatePicker } from 'webxui/date-picker'
import 'webxui/styles.css'

export function Example() {
  return (
    <DatePicker
      label={"Review date"}
      mode={"single"}
      disabled={false}
      quickDates={[{ label: 'Next review', date: new Date(2026, 11, 19) }]}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined |  | Names the date field and its popover. |
| placeholder | ReactNode |  | Supplies text displayed when no date has been selected. |
| disabled | boolean \| undefined |  | Prevents opening the picker and disables its form fields. |
| name | string \| undefined |  | Submits the selected date, or the start of a range, as YYYY-MM-DD. |
| mode | "single" \| "range" \| undefined |  | Opens a calendar for a single date. Keeps the popover open until both endpoints have been selected. |
| value | Date \| DateRange \| null \| undefined |  | Sets the selected date in controlled mode. Sets the range in controlled mode. |
| defaultValue | Date \| DateRange \| null \| undefined |  | Sets the initial date in uncontrolled mode. Sets the initial range in uncontrolled mode. |
| onValueChange | ((value: Date \| null) => void) \| ((value: DateRange \| null) => void) \| undefined |  | Receives a newly selected date or null after clearing. Receives a partial or complete range, or null after clearing it. |
| calendar | PickerCalendar<"single"> \| PickerCalendar<"range"> \| undefined |  | Supplies date bounds, localization, and calendar configuration. Supplies range presets, date bounds, and localization. |
| quickDates | readonly DatePickerShortcut[] \| undefined |  | Places named date shortcuts beside the trigger. |
| endName | string \| undefined |  | Submits the end of the selected range as YYYY-MM-DD. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
