# Input OTP

Reads an emailed or texted verification code with one focusable, paste-friendly input.

## Install

```sh
npx webxui add input-otp
```

## Imports

```tsx
import { InputOtp } from 'webxui/input-otp'
```

## Example

```tsx
import { InputOtp } from 'webxui/input-otp'
import 'webxui/styles.css'

export function Example() {
  return (
    <InputOtp aria-label={"Verification code"} disabled={false} />
  )
}
```

## Properties

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| length | 6 \| 4 \| 5 \| 7 \| 8 \| undefined | 6 | Sets the number of digits accepted. |
| value | string \| undefined |  | Sets the current digits when controlled. |
| defaultValue | string \| undefined | '' | Supplies initial digits when uncontrolled. |
| onValueChange | ((value: string) => void) \| undefined |  | Receives the normalized digits. |
| className | string \| undefined |  |  |
| id | string \| undefined |  |  |
| children | ReactNode |  |  |
| disabled | boolean \| undefined |  |  |

- Associate each editable control with a visible label or an accessible name.
