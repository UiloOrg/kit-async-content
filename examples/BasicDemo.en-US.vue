<script setup lang="ts">
import { UAsyncContent } from '@uilo/kit-async-content';

const load = async (): Promise<string> => 'Content loaded';
</script>

<template>
  <UAsyncContent :action="load" error-text="Failed to load" error-button-text="Retry">
    <p class="async-content-demo__text">Content loaded</p>
  </UAsyncContent>
</template>

<style scoped>
.async-content-demo__text {
  margin: 0;
  color: var(--uilo-color-text);
}
</style>
