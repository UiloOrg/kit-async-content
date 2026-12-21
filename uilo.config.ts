import { defineUiloConfig } from '@uilo/config/docs';
import { component } from '@uilo/config/rules';

export default defineUiloConfig({
  rules: component,
  docs: {
    package: {
      kind: 'component',
      name: 'UAsyncContent',
      slug: 'async-content',
      siteId: 'kit',
      sitePath: 'components/async-content',
      category: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
      since: '0.1.1',
      examplesOrder: ['BasicDemo', 'ManualDemo', 'SkeletonDemo', 'InnerDemo', 'SlotDemo'],
      readmeBanner: {
        light: './assets/uilo-kit-lockup.svg',
        dark: './assets/uilo-kit-lockup-dark.svg',
        alt: 'Uilo Kit',
        width: 168,
      },
    },
  },
});
