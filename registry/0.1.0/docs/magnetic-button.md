# Magnetic Button

Pull the visible action toward the pointer while keeping the hit target still.

## Install

```sh
npx webxui add magnetic-button
```

## Imports

```tsx
import { MagneticButton } from 'webxui/magnetic-button'
```

## Example

```tsx
import { MagneticButton } from 'webxui/magnetic-button'
import 'webxui/styles.css'

export function Example() {
  return (
    <MagneticButton disabled={false}>Magnetic Button</MagneticButton>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| radius | number \| undefined | 9 |  |
| disabled | boolean \| undefined |  |  |
| type | "button" \| "submit" \| "reset" \| undefined | 'button' |  |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode | 'Try attraction' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Preserve access to the content and controls when reduced motion is enabled.
