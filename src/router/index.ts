import { createRouter, createWebHistory } from "vue-router";
import MainLayout from "../layout/MainLayout.vue";

import Analytics from "../views/Analytics.vue";

const routes = [
  {
    path: "/",
    component: MainLayout,
    redirect: "/analytics",
    children: [
      {
        path: "analytics",
        component: Analytics,
      },
    ],
  },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
