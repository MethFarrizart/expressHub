import { ofetch } from "ofetch";
import Swal from "sweetalert2";

export function ifetch(url, body, responseType = "json") {
  return ofetch.create({
    baseURL: url,
    body: body,
    responseType: responseType,
    headers: {
      Accept: "application/json",
    },
    async onRequestError({ request, options, error }) {
      Swal.fire({
        icon: "error",
        title: error,
        text: request,
      });
    },
    async onResponse({ request, response, options }) {
      Swal.fire({
        icon: "success",
        title: "success",
        text: response.statusText,
      });
    },

    async onResponseError({ request, response, options }) {
      Swal.fire({
        icon: "error",
        title: response.status,
        text: response.status,
      });
    },
  });
}
