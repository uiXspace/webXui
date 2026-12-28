# Number Roll-Up

Animate a formatted value from its previously displayed number.

## Install

```sh
npx webxui add number-rollup
```

## Imports

```tsx
import { NumberRollup } from 'webxui/number-rollup'
```

## Example

```tsx
import { NumberRollup } from 'webxui/number-rollup'
import 'webxui/styles.css'

export function Example() {
  return (
    <NumberRollup duration={230} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined | 1842 |  |
| from | number \| undefined |  |  |
| duration | number \| undefined | 230 |  |
| locale | string \| readonly string[] \| undefined |  |  |
| format | Intl.NumberFormatOptions \| undefined | decimal |  |

- Preserve access to the content and controls when reduced motion is enabled.
