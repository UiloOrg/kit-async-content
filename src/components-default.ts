import type {
  Props as UAsyncContentProps,
  Emits as UAsyncContentEmits,
  Slots as UAsyncContentSlots,
} from './UAsyncContent.vue';
import type { UiloComponentDefault } from '@uilo/kit-config';

declare module '@uilo/kit-config' {
  interface UiloComponentDefaults {
    UAsyncContent?: UiloComponentDefault<
      UAsyncContentProps,
      UAsyncContentEmits,
      UAsyncContentSlots
    >;
  }
}
