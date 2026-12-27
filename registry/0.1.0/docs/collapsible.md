# Collapsible

Reveals supporting content through a native keyboard-accessible disclosure.

## Install

```sh
npx webxui add collapsible
```

## Imports

```tsx
import { Collapsible } from 'webxui/collapsible'
```

## Example

```tsx
import { Collapsible } from 'webxui/collapsible'
import 'webxui/styles.css'

export function Example() {
  return (
    <Collapsible title={"More details"}>Collapsible content remains available to the disclosure control.</Collapsible>
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| title | ReactNode |  | Names the disclosure and serves as its interactive trigger. |
| defaultOpen | boolean \| undefined | false | Sets the first-rendered expanded state. |
| name | string \| undefined |  | Groups mutually exclusive disclosures by the same name. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |

