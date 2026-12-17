import { createApp } from 'vue';

import Demo from '../../examples/BasicDemo.vue';

import CoverageDemo from './CoverageDemo.vue';

const hasCoverage = new URLSearchParams(window.location.search).has('coverage');

createApp(hasCoverage ? CoverageDemo : Demo).mount('#app');
