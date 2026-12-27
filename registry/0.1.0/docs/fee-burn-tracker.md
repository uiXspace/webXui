# Fee Burn by Project

Compare fee consumption against earned progress and identify overrun projects.

## Install

```sh
npx webxui add fee-burn-tracker
```

## Imports

```tsx
import { FeeBurnTracker } from 'webxui/fee-burn-tracker'
```

## Example

```tsx
import { FeeBurnTracker } from 'webxui/fee-burn-tracker'
import 'webxui/styles.css'

export function Example() {
  return (
    <FeeBurnTracker label={"Fee burn by project"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| projects | readonly FeeBurnProject[] \| undefined | projectsSample |  |
| label | string \| undefined | 'Fee burn by project' |  |

- Use the label property to identify this component in context.
