# Marker

Mark a time boundary or an event between message or timeline rows.

## Install

```sh
npx webxui add marker
```

## Imports

```tsx
import { Marker } from 'webxui/marker'
```

## Example

```tsx
import { Marker } from 'webxui/marker'
import 'webxui/styles.css'

export function Example() {
  return (
    <Marker variant={"separator"}>Marker</Marker>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode |  |  |
| leading | ReactNode |  |  |
| variant | "separator" \| "event" \| undefined | 'separator' |  |

