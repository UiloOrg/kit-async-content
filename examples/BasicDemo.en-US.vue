<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return 'Content loaded';
};
</script>

<template>
  <div class="async-content-demo">
    <UButton size="sm" variant="primary" @click="content?.reload()">Reload</UButton>
    <UAsyncContent
      ref="content"
      :action="load"
      :delay="300"
      error-title="Load failed"
      error-text="Check your network and try again"
      error-button-text="Retry"
    >
      <p class="async-content-demo__text">Content loaded</p>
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

.async-content-demo__text {
  margin: 0;
  color: var(--uilo-color-text-primary);
}
</style>
