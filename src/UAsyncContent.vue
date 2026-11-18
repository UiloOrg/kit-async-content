<script setup lang="ts" generic="T = unknown">
import { UEmpty } from '@uilo/kit-empty';
import { ULoadingOverlay } from '@uilo/kit-loading';
import { USpinner } from '@uilo/kit-spinner';
import { computed, onActivated, onMounted, ref } from 'vue';

import type { Emits, Props } from './async-content.types';

const props = withDefaults(defineProps<Props<T>>(), {
  mode: 'page',
  errorText: '',
  errorButtonText: '',
  autoLoad: true,
  refreshOnActivated: false,
});
const emit = defineEmits<Emits<T>>();

const status = ref(props.autoLoad ? 'loading' : 'idle');
const errorMessage = ref('');
let latestRequest = 0;
let activatedOnce = false;

const execute = async (): Promise<void> => {
  if (!props.action) {
    status.value = 'success';
    return;
  }
  const request = ++latestRequest;
  status.value = 'loading';
  errorMessage.value = '';
  try {
    const payload = await props.action();
    if (request !== latestRequest) return;
    status.value = 'success';
    emit('success', payload);
  } catch (error) {
    if (request !== latestRequest) return;
    status.value = 'error';
    errorMessage.value = error instanceof Error ? error.message : String(error);
    emit('error', error);
  }
};

const reload = async (): Promise<void> => {
  emit('retry');
  await execute();
};

onMounted(() => {
  if (props.autoLoad) void execute();
});

onActivated(() => {
  if (!activatedOnce) {
    activatedOnce = true;
    return;
  }
  if (props.refreshOnActivated && status.value !== 'loading') void execute();
});

defineExpose({ reload, status: computed(() => status.value) });
</script>

<template>
  <div class="u-async-content" :data-state="status">
    <slot v-if="status === 'success'" />
    <template v-else-if="status === 'loading'">
      <slot name="loading">
        <ULoadingOverlay v-if="mode === 'page'" open />
        <div v-else class="u-async-content__loading" role="status">
          <USpinner />
        </div>
      </slot>
    </template>
    <template v-else-if="status === 'error'">
      <slot name="error">
        <UEmpty
          :description="errorText || errorMessage"
          :image="errorImage"
          :action-text="errorButtonText"
          :on-action="reload"
        />
      </slot>
    </template>
  </div>
</template>

<style scoped>
.u-async-content {
  display: block;
  min-width: 0;
}

.u-async-content__loading {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--uilo-space-8);
}
</style>
