# use-courier

A headless React hook and Vue 3 composable for file uploads with real progress tracking, retries, cancellation, and chunked uploads for large files.

[Documentation](https://mrphilipp7.github.io/useCourier/) · [GitHub](https://github.com/mrphilipp7/useCourier) · [npm](https://www.npmjs.com/package/use-courier)

## Why

`fetch` can't report upload progress. `use-courier` uses `XMLHttpRequest` under the hood to expose real 0–100% progress, wrapped in a small, typed, headless hook you build your own upload UI on.

- **Real upload progress** per file, as bytes are actually sent
- **Retries** without asking the user to re-select the file
- **Cancellation** of one upload, or all of them on unmount
- **Chunked uploads** for large files, retrying failed chunks independently
- **React and Vue** with the same API

## Install

```sh
npm install use-courier
```

## Usage

::: code-group

```tsx [React]
import type { ChangeEvent } from 'react';
import { useCourier } from 'use-courier';

export function FileUpload() {
  const { files, addFile } = useCourier({ url: '/api/uploads' });

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    Array.from(event.target.files ?? []).forEach((file) => void addFile(file));
  }

  return (
    <>
      <input type="file" multiple onChange={handleFileChange} />
      {files.map((item) => (
        <p key={item.id}>
          {item.file.name}: {item.status} ({item.uploadProgress}%)
        </p>
      ))}
    </>
  );
}
```

```vue [Vue]
<script setup lang="ts">
import { useCourier } from 'use-courier/vue';

const { files, addFile } = useCourier({ url: '/api/uploads' });

function handleFileChange(event: Event) {
  const input = event.target as HTMLInputElement;
  Array.from(input.files ?? []).forEach((file) => addFile(file));
}
</script>

<template>
  <input type="file" multiple @change="handleFileChange" />
  <p v-for="item in files" :key="item.id">
    {{ item.file.name }}: {{ item.status }} ({{ item.uploadProgress }}%)
  </p>
</template>
```

:::

See the [full documentation](https://mrphilipp7.github.io/useCourier/) for the API reference and backend guides.
