import axios from "axios";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  nuxtApp.provide(
    "axios",
    axios.create({
      baseURL: config.public.API_URL, // Use the exposed runtime config API URL
    })
  );
});
