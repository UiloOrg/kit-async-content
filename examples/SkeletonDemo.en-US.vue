<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { USkeleton } from '@uilo/kit-skeleton';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = (): Promise<string> =>
  new Promise((resolve) => setTimeout(() => resolve('Content loaded'), 1200));
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">Reload</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      mode="block"
      error-text="Failed to load"
      error-button-text="Retry"
    >
      <template #loading>
        <USkeleton :rows="3" />
      </template>
      <p class="async-content-skeleton__text">Content loaded</p>
    </UAsyncContent>
  </div>
</template>

<style scoped>
.async-content-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-3);
}

.async-content-demo > .u-button {
  align-self: flex-start;
}

.async-content-skeleton__text {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
