# Button to Progress Morph

Opens a file picker and transforms into a progress indicator while the upload runs.

## Install

```sh
npx webxui add morph-upload-btn
```

## Imports

```tsx
import { MorphUploadButton } from 'webxui/morph-upload-btn'
```

## Example

```tsx
import { MorphUploadButton } from 'webxui/morph-upload-btn'
import 'webxui/styles.css'

export function Example() {
  return (
    <MorphUploadButton
      accept={"text/plain"}
      onUpload={async (file, { reportProgress }) => { await file.text(); reportProgress(100) }}
      disabled={false}
    >Read a text file</MorphUploadButton>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| onUpload | (file: File, control: UploadControl) => Promise<unknown> |  | Handles the selected file and reports progress. |
| accept | string \| undefined |  | Restricts the file types presented by the file picker. |
| onError | ((error: unknown) => void) \| undefined |  | Receives a rejected upload. |
| uploadedLabel | ReactNode | 'Uploaded ✓' | Supplies the feedback shown after a successful upload. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
