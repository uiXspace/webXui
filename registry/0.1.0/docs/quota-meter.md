# Quota & Usage Meter

Show separate contributors to a quota and transition to warning tone near capacity.

## Install

```sh
npx webxui add quota-meter
```

## Imports

```tsx
import { QuotaMeter } from 'webxui/quota-meter'
```

## Example

```tsx
import { QuotaMeter } from 'webxui/quota-meter'
import 'webxui/styles.css'

export function Example() {
  return (
    <QuotaMeter label={"Storage quota"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| segments | readonly QuotaSegment[] \| undefined | preview |  |
| limit | number \| undefined | 100 |  |
| warningAt | number \| undefined | 0.8 |  |
| label | string \| undefined | 'Storage quota' |  |
| unit | string \| undefined | 'GB' |  |

- Use the label property to identify this component in context.
