# headless-upload

A headless React hook and Vue 3 composable for file uploads with real progress tracking, retries, cancellation, and chunked uploads for large files.

[Documentation](https://mrphilipp7.github.io/headless-upload/) · [GitHub](https://github.com/mrphilipp7/headless-upload) · [npm](https://www.npmjs.com/package/headless-upload)

Previously published as `use-courier`. See the [migration guide](https://mrphilipp7.github.io/headless-upload/migrating-from-use-courier).

## Why

`fetch` can't report upload progress. `headless-upload` uses `XMLHttpRequest` under the hood to expose real 0–100% progress, wrapped in a small, typed, headless hook you build your own upload UI on.

- **Real upload progress** per file, as bytes are actually sent
- **Retries** without asking the user to re-select the file
- **Cancellation** of one upload, or all of them on unmount
- **Chunked uploads** for large files, retrying failed chunks independently
- **React and Vue** with the same API

## Install

```sh
npm install headless-upload
```

## Usage

::: code-group

```tsx [React]
import type { ChangeEvent } from 'react';
import { useUpload } from 'headless-upload';

export function FileUpload() {
  const { files, addFile } = useUpload({ url: '/api/uploads' });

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
import { useUpload } from 'headless-upload/vue';

const { files, addFile } = useUpload({ url: '/api/uploads' });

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

See the [full documentation](https://mrphilipp7.github.io/headless-upload/) for the API reference and backend guides.
