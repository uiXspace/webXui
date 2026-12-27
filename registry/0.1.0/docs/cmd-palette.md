# Frosted ⌘K Palette

Add a configurable modifier shortcut to the existing command palette.

## Install

```sh
npx webxui add cmd-palette
```

## Imports

```tsx
import { CmdPalette } from 'webxui/cmd-palette'
```

## Example

```tsx
import { CmdPalette } from 'webxui/cmd-palette'
import 'webxui/styles.css'

export function Example() {
  return (
    <CmdPalette />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| hotkey | string \| undefined | 'k' |  |
| onSelect | ((value: string) => void) \| undefined |  | Receives the selected command's value. |
| items | readonly CommandItem[] \| undefined | items | Supplies the available commands. |
| title | string \| undefined |  | Names the command palette. |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| placeholder | string \| undefined |  | Sets the search input's placeholder. |
| trigger | ReactNode | 'Open command palette' | Renders the trigger for the command dialog. |
| defaultOpen | boolean \| undefined | false | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives visibility changes. |

