<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { h, ref } from 'vue';

import { UAsyncContent, type AsyncContentExpose } from '@uilo/kit-async-content';

const content = ref<AsyncContentExpose | null>(null);
const load = (): Promise<void> => Promise.reject(new Error('Request failed'));

const resultAction = () =>
  h(UButton, { size: 'sm', onClick: () => void content.value?.reload() }, () => 'Retry');
</script>

<template>
  <UAsyncContent
    ref="content"
    mode="block"
    :action="load"
    :sub-components="{
      result: {
        props: { title: 'Could not load' },
        slots: { action: resultAction },
      },
    }"
  >
    <template #default>Content</template>
  </UAsyncContent>
</template>

<style scoped>
.u-async-content {
  min-height: var(--uilo-size-220);
}
</style>
