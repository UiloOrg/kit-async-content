/** 内部组件透传清单。 */
export const internals = {
  result: {
    component: 'UResult',
    events: ['action'],
    slots: ['action'],
    protectedProps: ['status'],
    protectedSlots: [],
  },
  loadingBlock: {
    component: 'ULoadingBlock',
    events: ['update:open', 'closed'],
    slots: [],
    protectedProps: ['open'],
    protectedSlots: [],
  },
  loadingOverlay: {
    component: 'ULoadingOverlay',
    events: ['update:open', 'closed'],
    slots: [],
    protectedProps: ['open', 'inline'],
    protectedSlots: [],
  },
} as const;
