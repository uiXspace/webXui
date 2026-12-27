# Resource Gantt & Dependencies

Schedule sessions with keyboard or drag, cascading dependent shifts and offering undo.

## Install

```sh
npx webxui add gantt-dependency-board
```

## Imports

```tsx
import { GanttDependencyBoard } from 'webxui/gantt-dependency-board'
```

## Example

```tsx
import { GanttDependencyBoard } from 'webxui/gantt-dependency-board'
import 'webxui/styles.css'

export function Example() {
  return (
    <GanttDependencyBoard label={"Dependency board"} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| tasks | readonly GanttTask[] \| undefined |  |  |
| defaultTasks | readonly GanttTask[] \| undefined | defaultSchedule |  |
| onTasksChange | ((tasks: readonly GanttTask[]) => void) \| undefined |  |  |
| days | readonly string[] \| undefined | defaultDays |  |
| label | string \| undefined | 'Dependency board' |  |

- Actions use buttons. Enter and Space activate a focused action. Give icon-only actions an accessible name.
- For graphics that communicate data, include a readable label or text summary.
