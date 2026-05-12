declare module 'vue-router' {
  import type { Router, RouteRecordRaw } from 'vue-router/dist/vue-router';
  export const createRouter: (...args: any[]) => Router;
  export const createWebHistory: (...args: any[]) => any;
  export type { RouteRecordRaw };
}