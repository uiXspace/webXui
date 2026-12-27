# Accordion

Arranges related disclosures into an accordion.

## Install

```sh
npx webxui add accordion
```

## Imports

```tsx
import { Accordion } from 'webxui/accordion'
```

## Example

```tsx
import { Accordion } from 'webxui/accordion'
import 'webxui/styles.css'

export function Example() {
  return (
    <Accordion items={[{"value":"install","title":"Installation","content":"Install the package or add source files."},{"value":"usage","title":"Usage","content":"Configure the component through its public API."}]} multiple={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| items | readonly { value: string; title: ReactNode; content: ReactNode; }[] |  | Supplies the disclosure headings and rendered panel contents. |
| multiple | boolean \| undefined | false | Controls whether multiple items may be opened simultaneously. |
| defaultValue | readonly string[] \| undefined | [] | Supplies the initial open items. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |

