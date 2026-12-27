# Lightbox Gallery

Open media or swatches in a keyboard-navigable, focus-contained gallery.

## Install

```sh
npx webxui add lightbox-gallery
```

## Imports

```tsx
import { LightboxGallery } from 'webxui/lightbox-gallery'
```

## Example

```tsx
import { LightboxGallery } from 'webxui/lightbox-gallery'
import 'webxui/styles.css'

export function Example() {
  return (
    <LightboxGallery label={"Gallery"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly GalleryItem[] \| undefined | sample |  |
| label | string \| undefined | 'Gallery' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Give the dialog a descriptive title. Keep focusable actions inside the dialog and support Escape dismissal.
