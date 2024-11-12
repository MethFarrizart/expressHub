import { defineNuxtPlugin } from "#app";
import { createInertiaApp } from "@inertiajs/inertia-vue3";
import { Inertia } from "@inertiajs/inertia";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use({
    install(App) {
      createInertiaApp({
        resolve: (name) => require(`@/pages/${name}`), // Adjust based on your directory structure
        setup({ app, el, props, plugin }) {
          app.use(plugin);
          app.mount(app, el, props);
        },
      });

      // Optional: add Inertia instance to Vue's global properties
      App.config.globalProperties.$inertia = Inertia;
    },
  });
});
