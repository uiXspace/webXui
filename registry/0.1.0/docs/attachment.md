# Attachment

A scroll-snap queue for user files and their live transfer status.

## Install

```sh
npx webxui add attachment
```

## Imports

```tsx
import { Attachment } from 'webxui/attachment'
```

## Example

```tsx
import { Attachment } from 'webxui/attachment'
import 'webxui/styles.css'

export function Example() {
  return (
    <Attachment />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| files | readonly AttachmentItem[] \| undefined | previewFiles |  |
| onRetry | ((file: AttachmentItem) => void) \| undefined |  |  |
| onRemove | ((file: AttachmentItem) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
