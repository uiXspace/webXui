# Questionnaire

Step through single-choice, multiple-choice, or text questions with Back and Skip.

## Install

```sh
npx webxui add questionnaire
```

## Imports

```tsx
import { Questionnaire } from 'webxui/questionnaire'
```

## Example

```tsx
import { Questionnaire } from 'webxui/questionnaire'
import 'webxui/styles.css'

export function Example() {
  return (
    <Questionnaire variant={"wizard"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | string \| undefined | 'Project questionnaire' |  |
| questions | readonly Question[] \| undefined | sample |  |
| variant | "compact" \| "wizard" \| undefined | 'wizard' |  |
| onComplete | ((answers: Readonly<Record<string, Answer>>) => void) \| undefined |  |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- Associate each editable control with a visible label or an accessible name.
