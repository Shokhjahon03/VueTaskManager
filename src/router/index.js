import { createRouter, createWebHistory } from "vue-router";
import TaskBoard from "../pages/TaskBoard.vue";

const routes = [
  {
    path: "/",
    redirect: "/tasks",
  },
  {
    path: "/tasks",
    name: "Tasks",
    component: TaskBoard,
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
});
