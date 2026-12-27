# Asymmetric Bento Telemetry

Gives a primary tile more room while stacking two companion tiles on wider screens.

## Install

```sh
npx webxui add asymmetric-bento
```

## Imports

```tsx
import { AsymmetricBento } from 'webxui/asymmetric-bento'
```

## Example

```tsx
import { AsymmetricBento } from 'webxui/asymmetric-bento'
import 'webxui/styles.css'

export function Example() {
  return (
    <AsymmetricBento
      hero={"Project overview"}
      upper={"Recent activity"}
      lower={"Upcoming milestones"}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| hero | ReactNode |  | Supplies the prominent, larger content area. |
| upper | ReactNode |  | Supplies the upper supporting content area. |
| lower | ReactNode |  | Supplies the lower supporting content area. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

