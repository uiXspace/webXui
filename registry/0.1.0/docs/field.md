# Field

Associates a form control with a label, supporting text, and validation feedback.

## Install

```sh
npx webxui add field
```

## Imports

```tsx
import { Field } from 'webxui/field'
```

## Example

```tsx
import { Field } from 'webxui/field'
import 'webxui/styles.css'

export function Example() {
  return (
    <Field
      label={"Work email"}
      description={"Used for account updates."}
      children={<input type="email" placeholder="you@example.com" />}
    />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| children | ReactElement<{ id?: string; 'aria-describedby'?: string; 'aria-invalid'?: boolean \| "true" \| "false" \| "grammar" \| "spelling"; required?: boolean; }, string \| import("/workspace/ui/node_modules/.pnpm/@types+react@19.3.4/node_modules/@types/react/index").JSXElementConstructor<any>> |  | The form control must forward ordinary input accessibility attributes. |
| label | ReactNode |  | Names the form control. |
| description | ReactNode |  | Explains the expected value or format. |
| error | ReactNode |  | Shows an error and marks the control invalid. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |

- Use the label property to identify this component in context.
