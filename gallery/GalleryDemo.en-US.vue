<script setup lang="ts">
import { UAsyncContent } from '@uilo/kit-async-content';

const load = (): Promise<void> => Promise.resolve();
</script>

<template>
  <div class="gallery-demo">
    <div class="wide">
      <UAsyncContent :action="load"><p class="hint">Content loaded</p></UAsyncContent>
    </div>
  </div>
</template>

<style scoped>
.gallery-demo {
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: var(--uilo-space-2);
  width: calc(180 * var(--uilo-unit));
  padding: var(--uilo-space-3);
  border-radius: var(--uilo-radius-lg);
  background: var(--uilo-color-bg-surface);
  box-shadow: var(--uilo-shadow-sm);
}

.gallery-demo > * {
  flex-shrink: 0;
}

.row {
  display: flex;
  align-items: center;
  gap: var(--uilo-space-2);
}

.block {
  position: relative;
  width: 100%;
  height: calc(64 * var(--uilo-unit));
}

.media {
  width: 100%;
}

.bar {
  padding: var(--uilo-space-1) var(--uilo-space-2);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-bg-subtle);
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.cell {
  display: flex;
  align-items: center;
  justify-content: center;
  height: var(--uilo-size-28);
  border-radius: var(--uilo-radius-sm);
  background: var(--uilo-color-brand-100);
  color: var(--uilo-color-brand-700);
  font-size: var(--uilo-font-size-12);
}

.wide {
  width: 100%;
}

.caption {
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-12);
}

.block__lines {
  display: flex;
  flex-direction: column;
  gap: var(--uilo-space-1);
  padding: var(--uilo-space-2);
}

.block__lines i {
  height: var(--uilo-space-1);
  border-radius: var(--uilo-radius-full);
  background: var(--uilo-color-border-subtle);
}

.block__lines i:last-child {
  width: 60%;
}
</style>
