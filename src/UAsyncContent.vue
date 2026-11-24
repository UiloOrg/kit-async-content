<script setup lang="ts" generic="T = unknown">
import { ULoadingBlock, type LoadingBlockProps } from '@uilo/kit-loading-block';
import { ULoadingOverlay, type LoadingOverlayProps } from '@uilo/kit-loading-overlay';
import { UResult, type ResultProps } from '@uilo/kit-result';
import { mergeSubProps } from '@uilo/kit-sub-components';
import { computed, onActivated, onMounted, ref, type ComponentPublicInstance } from 'vue';

import { internals } from './internals';

import type { Emits, Props } from './async-content.types';

const props = withDefaults(defineProps<Props<T>>(), {
  mode: 'page',
  errorTitle: '',
  errorText: '',
  errorButtonText: '',
  autoLoad: true,
  refreshOnActivated: false,
  subComponents: () => ({}),
});
const emit = defineEmits<Emits<T>>();

const status = ref(props.autoLoad ? 'loading' : 'idle');
const errorMessage = ref('');
const rootEl = ref<HTMLElement | null>(null);
const resultRef = ref<ComponentPublicInstance | null>(null);
const loadingBlockRef = ref<ComponentPublicInstance | null>(null);
const loadingOverlayRef = ref<ComponentPublicInstance | null>(null);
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

const resultProps = computed<Partial<ResultProps>>(() => {
  const own: Partial<ResultProps> = { status: 'error' };
  if (props.errorTitle) own.title = props.errorTitle;
  if (props.errorText || errorMessage.value) {
    own.description = props.errorText || errorMessage.value;
  }
  if (props.errorImage) own.image = props.errorImage;
  if (props.errorButtonText) own.actionText = props.errorButtonText;
  return mergeSubProps(props.subComponents?.result?.props, own, internals.result.protectedProps);
});

const loadingBlockProps = computed<Partial<LoadingBlockProps>>(() =>
  mergeSubProps(
    props.subComponents?.loadingBlock?.props,
    { open: true },
    internals.loadingBlock.protectedProps,
  ),
);

const loadingOverlayProps = computed<Partial<LoadingOverlayProps>>(() =>
  mergeSubProps(
    props.subComponents?.loadingOverlay?.props,
    { open: true },
    internals.loadingOverlay.protectedProps,
  ),
);

const resultActionSlot = computed(() => props.subComponents?.result?.slots?.action);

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

defineExpose({
  get root(): HTMLElement | null {
    return rootEl.value;
  },
  get subComponents() {
    return {
      result: resultRef.value,
      loadingBlock: loadingBlockRef.value,
      loadingOverlay: loadingOverlayRef.value,
    };
  },
  reload,
  get status() {
    return status.value;
  },
});
</script>

<template>
  <div ref="rootEl" class="u-async-content" :data-state="status">
    <slot v-if="status === 'success'" />
    <template v-else-if="status === 'loading'">
      <slot name="loading">
        <ULoadingOverlay
          v-if="mode === 'page'"
          ref="loadingOverlayRef"
          v-bind="loadingOverlayProps"
          v-on="subComponents.loadingOverlay?.events ?? {}"
        />
        <ULoadingBlock
          v-else
          ref="loadingBlockRef"
          v-bind="loadingBlockProps"
          v-on="subComponents.loadingBlock?.events ?? {}"
        />
      </slot>
    </template>
    <template v-else-if="status === 'error'">
      <slot name="error">
        <UResult
          ref="resultRef"
          v-bind="resultProps"
          @action="reload"
          v-on="subComponents.result?.events ?? {}"
        >
          <template v-if="$slots['sub-component-result-action']" #action>
            <slot name="sub-component-result-action" />
          </template>
          <template v-else-if="resultActionSlot" #action>
            <component :is="resultActionSlot" />
          </template>
        </UResult>
      </slot>
    </template>
  </div>
</template>

<style scoped>
.u-async-content {
  display: block;
  min-width: 0;
}
</style>
