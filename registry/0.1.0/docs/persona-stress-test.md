# Persona Accessibility & i18n Stress Test

Exercise shared checkout controls under text scaling, localization, and high contrast.

## Install

```sh
npx webxui add persona-stress-test
```

## Imports

```tsx
import { PersonaStressTest } from 'webxui/persona-stress-test'
```

## Example

```tsx
import { PersonaStressTest } from 'webxui/persona-stress-test'
import 'webxui/styles.css'

export function Example() {
  return (
    <PersonaStressTest />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Persona stress test' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
