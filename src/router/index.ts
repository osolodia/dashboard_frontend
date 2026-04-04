import { createRouter, createWebHistory } from "vue-router"

import HomeView from "../views/HomeView.vue";
import AdminView from "../views/AdminView.vue";
import WidgetsView from "../views/WidgetsView.vue";
import RoleView from "../views/RoleView.vue";

const routes = [
  { path: "/", name: "HomeView", component: HomeView },
  { path: "/admin", name: "AdminView", component: AdminView },
  { path: "/widgets", name: "WidgetsView", component: WidgetsView },
  { path: "/roles", name: "RoleView", component: RoleView }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router 