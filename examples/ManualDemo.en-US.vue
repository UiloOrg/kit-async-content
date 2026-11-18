<script setup lang="ts">
import { ref } from 'vue';

import { UAsyncContent } from '@uilo/kit-async-content';

const content = ref<{ reload: () => Promise<void> } | null>(null);

const load = async (): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return 'Loaded manually';
};
</script>

<template>
  <div class="async-content-demo">
    <button type="button" class="async-content-demo__button" @click="content?.reload()">
      Load manually
    </button>
    <UAsyncContent ref="content" :action="load" :auto-load="false">
      <p class="async-content-demo__text">Loaded manually</p>
    </UAsyncContent>
  </div>
</template>

<style scoped>
.async-content-demo {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-4);
}

.async-content-demo__button {
  align-self: flex-start;
  min-height: 44px;
  padding: 0 var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-default);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg);
  color: var(--uilo-color-text);
  cursor: pointer;
}

.async-content-demo__text {
  margin: 0;
  color: var(--uilo-color-text);
}
</style>
