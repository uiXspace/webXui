# Time Slot Picker

Select one available appointment from a grid of grouped time slots.

## Install

```sh
npx webxui add time-slot-picker
```

## Imports

```tsx
import { TimeSlotPicker } from 'webxui/time-slot-picker'
```

## Example

```tsx
import { TimeSlotPicker } from 'webxui/time-slot-picker'
import 'webxui/styles.css'

export function Example() {
  return (
    <TimeSlotPicker label={"Available times"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| slots | readonly TimeSlot[] \| undefined | sample |  |
| value | string \| undefined |  |  |
| defaultValue | string \| undefined | '' |  |
| onValueChange | ((value: string) => void) \| undefined |  |  |
| label | string \| undefined | 'Available times' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
