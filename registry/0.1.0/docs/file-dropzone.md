# File Dropzone

Accept local files and optionally report progress from a caller-provided upload operation.

## Install

```sh
npx webxui add file-dropzone
```

## Imports

```tsx
import { FileDropzone } from 'webxui/file-dropzone'
```

## Example

```tsx
import { FileDropzone } from 'webxui/file-dropzone'
import 'webxui/styles.css'

export function Example() {
  return (
    <FileDropzone label={"Add files"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| label | string \| undefined | 'Add files' |  |
| accept | string \| undefined | '' |  |
| multiple | boolean \| undefined | true |  |
| maxBytes | number \| undefined |  |  |
| onFiles | ((files: readonly File[]) => void) \| undefined |  |  |
| upload | ((file: File, progress: (percent: number) => void) => Promise<void>) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
