# Onboarding flow

Collect onboarding preferences in a navigable questionnaire.

## Install

```sh
npx webxui add onboarding-flow
```

## Imports

```tsx
import { OnboardingFlow } from 'webxui/onboarding-flow'
```

## Example

```tsx
import { OnboardingFlow } from 'webxui/onboarding-flow'
import 'webxui/styles.css'

export function Example() {
  return (
    <OnboardingFlow />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Onboarding flow' |  |
| questions | readonly Question[] \| undefined |  |  |
| onComplete | ((answers: Readonly<Record<string, Answer>>) => void) \| undefined |  |  |

