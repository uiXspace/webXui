# Onboarding Checklist

Track setup tasks and reflect completion in a live progress indicator.

## Install

```sh
npx webxui add onboarding-checklist
```

## Imports

```tsx
import { OnboardingChecklist } from 'webxui/onboarding-checklist'
```

## Example

```tsx
import { OnboardingChecklist } from 'webxui/onboarding-checklist'
import 'webxui/styles.css'

export function Example() {
  return (
    <OnboardingChecklist label={"Get started"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tasks | readonly OnboardingTask[] \| undefined | preview |  |
| checked | readonly string[] \| undefined |  |  |
| defaultChecked | readonly string[] \| undefined | [] |  |
| onCheckedChange | ((checked: readonly string[]) => void) \| undefined |  |  |
| label | string \| undefined | 'Get started' |  |

- Associate each editable control with a visible label or an accessible name.
