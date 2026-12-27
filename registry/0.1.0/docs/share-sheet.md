# Focused Share Sheet

Present contacts, link scope, and a copyable URL in a bottom-anchored share sheet.

## Install

```sh
npx webxui add share-sheet
```

## Imports

```tsx
import { ShareSheet } from 'webxui/share-sheet'
```

## Example

```tsx
import { ShareSheet } from 'webxui/share-sheet'
import 'webxui/styles.css'

export function Example() {
  return (
    <ShareSheet />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| url | string \| undefined |  |  |
| contacts | readonly ShareContact[] \| undefined | defaultContacts |  |
| defaultScope | "link" \| "private" \| undefined | 'link' |  |
| onScopeChange | ((scope: "private" \| "link") => void) \| undefined |  |  |
| onShare | ((contact: ShareContact) => void) \| undefined |  |  |
| trigger | ReactNode | 'Share' |  |
| footer | ReactNode |  | Adds a footer of dialog actions. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| open | boolean \| undefined |  | Sets visibility in controlled mode. |
| defaultOpen | boolean \| undefined |  | Sets initial visibility in uncontrolled mode. |
| onOpenChange | ((open: boolean) => void) \| undefined |  | Receives requests to open or close the dialog. |
| description | ReactNode |  | Supplies optional instructions or context. |
| dismissOutside | boolean \| undefined |  | Closes the dialog when a pointer clicks the backdrop. |
| showClose | boolean \| undefined |  | Shows the standard close button in the header. |
| initialFocusRef | RefObject<HTMLElement \| null> \| undefined |  | Focuses a specific element inside the dialog after opening. |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
- Give the dialog a descriptive title. Keep focusable actions inside the dialog and support Escape dismissal.
