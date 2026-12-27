# Progress

Visualizes determinate or indeterminate progress with an accessible value.

## Install

```sh
npx webxui add progress
```

## Imports

```tsx
import { Progress } from 'webxui/progress'
```

## Example

```tsx
import { Progress } from 'webxui/progress'
import 'webxui/styles.css'

export function Example() {
  return (
    <Progress label={"Progress"}>Progress</Progress>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| value | number \| undefined |  | Sets progress in the interval from zero to max. Omit it for indeterminate progress. |
| max | number \| undefined | 100 | Sets the value that represents completion. |
| label | string \| undefined | 'Progress' | Associates a clear label with the progress indicator. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

- Use the label property to identify this component in context.
