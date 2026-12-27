# Inverted Hero KPI & Roll-Up

Show an inverted lead metric alongside supporting metrics with rolling values.

## Install

```sh
npx webxui add rolling-kpi-hero
```

## Imports

```tsx
import { RollingKpiHero } from 'webxui/rolling-kpi-hero'
```

## Example

```tsx
import { RollingKpiHero } from 'webxui/rolling-kpi-hero'
import 'webxui/styles.css'

export function Example() {
  return (
    <RollingKpiHero />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| groups | readonly KpiGroup[] \| undefined | sample |  |
| active | string \| undefined |  |  |
| onActiveChange | ((label: string) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
