# Micro-Animation Loader Matrix

Display a set of compact progress indicators with a shared loading announcement.

## Install

```sh
npx webxui add micro-loader-matrix
```

## Imports

```tsx
import { MicroLoaderMatrix } from 'webxui/micro-loader-matrix'
```

## Example

```tsx
import { MicroLoaderMatrix } from 'webxui/micro-loader-matrix'
import 'webxui/styles.css'

export function Example() {
  return (
    <MicroLoaderMatrix label={"Loading"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| variants | readonly MicroLoaderVariant[] \| undefined | variantsSample |  |
| label | string \| undefined | 'Loading' |  |
| active | boolean \| undefined | true |  |

- Use the label property to identify this component in context.
