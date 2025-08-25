import { createRouter, createWebHistory } from 'vue-router';
import InputPage from '@/components/InputPage.vue';
import TriangleDisplay from '@/components/TriangleDisplay.vue';

const routes = [
  { path: '/', component: InputPage },
  { path: '/triangle', component: TriangleDisplay },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});