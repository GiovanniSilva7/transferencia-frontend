import { createRouter, createWebHistory } from "vue-router";
import AgendarView from "@/views/AgendarView.vue";
import ExtratoView from "@/views/ExtratoView.vue";

const routes = [
  { path: "/", component: AgendarView },
  { path: "/extrato", component: ExtratoView }
];

export default createRouter({
  history: createWebHistory(),
  routes
});
