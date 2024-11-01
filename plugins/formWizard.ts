import Vue3FormWizard from "vue3-form-wizard";
import "vue3-form-wizard/dist/style.css";
import { defineNuxtPlugin } from "#app";

export default defineNuxtPlugin(async (nuxtApp) => {
  nuxtApp.vueApp.use(Vue3FormWizard);
});
