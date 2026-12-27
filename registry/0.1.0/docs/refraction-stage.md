# Atmospheric Refraction Stage

Float translucent content over a dotted atmosphere with drifting accent motes.

## Install

```sh
npx webxui add refraction-stage
```

## Imports

```tsx
import { RefractionStage } from 'webxui/refraction-stage'
```

## Example

```tsx
import { RefractionStage } from 'webxui/refraction-stage'
import 'webxui/styles.css'

export function Example() {
  return (
    <RefractionStage label={"Refraction stage"}>Atmospheric Refraction Stage</RefractionStage>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactNode | 'Frosted acrylic' |  |
| animated | boolean \| undefined | true |  |
| label | string \| undefined | 'Refraction stage' |  |

- Use the label property to identify this component in context.
- Preserve access to the content and controls when reduced motion is enabled.
