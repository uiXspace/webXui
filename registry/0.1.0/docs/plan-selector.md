# Plan selector

Choose a plan from a labeled group of options with supporting details.

## Install

```sh
npx webxui add plan-selector
```

## Imports

```tsx
import { PlanSelector } from 'webxui/plan-selector'
```

## Example

```tsx
import { PlanSelector } from 'webxui/plan-selector'
import 'webxui/styles.css'

export function Example() {
  return (
    <PlanSelector />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| plans | readonly { value: string; name: string; detail?: string; }[] \| undefined | samplePlans |  |
| value | string \| undefined |  |  |
| defaultValue | string \| undefined | 'studio' |  |
| onValueChange | ((value: string) => void) \| undefined |  |  |

