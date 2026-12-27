# Avatar presence states

Present profile avatars and readable availability states.

## Install

```sh
npx webxui add avatar-presence
```

## Imports

```tsx
import { AvatarPresence } from 'webxui/avatar-presence'
```

## Example

```tsx
import { AvatarPresence } from 'webxui/avatar-presence'
import 'webxui/styles.css'

export function Example() {
  return (
    <AvatarPresence />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| members | readonly PresenceMember[] \| undefined | examples |  |

