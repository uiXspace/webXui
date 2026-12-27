# Material Token Specimen

Preview the current theme's material finishes and inspect the applicable CSS variables.

## Install

```sh
npx webxui add morphism-specimen
```

## Imports

```tsx
import { MorphismSpecimen } from 'webxui/morphism-specimen'
```

## Example

```tsx
import { MorphismSpecimen } from 'webxui/morphism-specimen'
import 'webxui/styles.css'

export function Example() {
  return (
    <MorphismSpecimen label={"Material specimens"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tokenNames | readonly string[] \| undefined | tokens |  |
| label | string \| undefined | 'Material specimens' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
