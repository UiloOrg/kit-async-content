/** 组件元信息，供文档生成器读取。 */
export const meta = {
  name: 'UAsyncContent',
  category: 'feedback',
  since: '0.1.1',
  i18n: {
    'zh-CN': {
      title: '异步内容',
      description: '为异步页面或区块编排加载、成功与错误三态，并提供统一重试入口。',
    },
    'en-US': {
      title: 'Async Content',
      description: 'Orchestrates loading, success and error states for async pages or blocks.',
    },
  },
} as const;
