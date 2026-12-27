# Quizvio Exam Studio

Review questions and monitor an examination workspace.

## Install

```sh
npx webxui add exam-studio
```

## Imports

```tsx
import { ExamStudio } from 'webxui/exam-studio'
```

## Example

```tsx
import { ExamStudio } from 'webxui/exam-studio'
import 'webxui/styles.css'

export function Example() {
  return (
    <ExamStudio />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| questions | readonly Question[] \| undefined | examples |  |
| events | readonly TimelineEvent[] \| undefined | events |  |
| storageKey | string \| false \| undefined | 'webxui.quizvio.layout.v1' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
