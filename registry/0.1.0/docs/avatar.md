# Avatar

Shows an avatar image and replaces unsuccessful loads with labeled initials or custom content.

## Install

```sh
npx webxui add avatar
```

## Imports

```tsx
import { Avatar } from 'webxui/avatar'
```

## Example

```tsx
import { Avatar } from 'webxui/avatar'
import 'webxui/styles.css'

export function Example() {
  return (
    <Avatar alt={"Sofia Park"} size={"md"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| src | string \| undefined |  | Specifies the URL for the avatar image. |
| alt | string |  | Supplies the person's name or a description of the avatar. |
| fallback | ReactNode |  | Supplies visible content if the image is unavailable. |
| size | "sm" \| "md" \| "lg" \| undefined | 'md' | Chooses the visual dimensions. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

