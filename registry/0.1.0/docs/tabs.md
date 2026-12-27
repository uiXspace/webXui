# Tabs

Displays one active panel and supports arrow, Home, and End navigation.

## Install

```sh
npx webxui add tabs
```

## Imports

```tsx
import { Tabs } from 'webxui/tabs'
```

## Example

```tsx
import { Tabs } from 'webxui/tabs'
import 'webxui/styles.css'

export function Example() {
  return (
    <Tabs
      items={[{"value":"overview","label":"Overview","content":"Overview content"},{"value":"activity","label":"Activity","content":"Recent activity"}]}
      defaultValue={"overview"}
      label={"Example views"}
      variant={"underline"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly TabItem[] |  | Defines the selectable tabs and their associated panels. |
| value | string \| undefined |  | Sets the active tab in controlled mode. |
| defaultValue | string \| undefined |  | Sets the initial tab in uncontrolled mode. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the new tab value. |
| variant | "pill" \| "underline" \| undefined |  | Chooses the pill or underline appearance; the theme is used when omitted. |
| label | string \| undefined |  | Gives the tab list an accessible label. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |

- Arrow keys and Home or End move between tabs.
- Each panel is associated with its tab. Disabled tabs are skipped.
