# DateTime Picker

A date and time picker for [shadcn/ui](https://ui.shadcn.com), built on React Aria Components. It combines calendar selection with scrollable hour/minute/second/AM-PM columns, supports 12- and 24-hour formats, and lets you choose the granularity, from day only down to the second.

[Documentation & live demos](https://mrphilipp7.github.io/shadcn-datetime-picker/) · [GitHub](https://github.com/mrphilipp7/shadcn-datetime-picker)

## Install

```sh
npx shadcn@latest add mrphilipp7/shadcn-datetime-picker/datetime-picker
```

This installs `components/ui/datetime-picker.tsx` along with the shadcn components and dependencies it needs.

## Usage

```tsx
import { useState } from 'react';
import { type DateValue } from 'react-aria-components';

import { DateTimePicker } from '@/components/ui/datetime-picker';

export function Example() {
  const [value, setValue] = useState<DateValue | null>(null);

  return (
    <DateTimePicker
      label="Appointment"
      value={value}
      onChange={setValue}
      pickerProps={{ hourCycle: 24 }}
    />
  );
}
```

It works with shadcn's `Field` components and with React Hook Form, TanStack Form, and the other libraries on shadcn's forms page. See the [documentation](https://mrphilipp7.github.io/shadcn-datetime-picker/) for details.
