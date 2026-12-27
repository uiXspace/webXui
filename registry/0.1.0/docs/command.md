# Command

Searches and runs commands from a modal, keyboard-accessible palette.

## Install

```sh
npx webxui add command
```

## Imports

```tsx
import { Command } from 'webxui/command'
```

## Example

```tsx
import { Command } from 'webxui/command'
import 'webxui/styles.css'

export function Example() {
  return (
    <Command
      items={[{"value":"edit","label":"Edit project"},{"value":"duplicate","label":"Duplicate"},{"value":"archive","label":"Archive","disabled":true}]}
      trigger={"Open command palette"}
      onSelect={(value) => console.info(value)}
      placeholder={"Search commands…"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly CommandItem[] |  | Supplies the available commands. |
| onSelect | (value: string) => void |  | Receives the selected command's value. |
| trigger | ReactNode |  | Renders the trigger for the command dialog. |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined | false | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives visibility changes. |
| title | string \| undefined | 'Command palette' | Names the command palette. |
| placeholder | string \| undefined | 'Search commands…' | Sets the search input's placeholder. |

- Associate each editable control with a visible label or an accessible name.
- Give the dialog a descriptive title. Keep focusable actions inside the dialog and support Escape dismissal.
