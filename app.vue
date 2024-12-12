<template>
  <!-- <NuxtLayout>
    <NuxtPage />
  </NuxtLayout> -->

  <div class="w-full max-w-xs">
    <form class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> Product </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="text"
          v-model="form.product"
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> qty </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          v-model="form.qty"
        />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> price </label>
        <input
          class="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          type="number"
          v-model="form.price"
        />
      </div>

      <div class="flex items-center justify-between">
        <button
          class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          type="button"
          @click="insertProduct"
        >
          Submit
        </button>
      </div>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import axios from "axios";

const config = useRuntimeConfig();

const form = ref({
  product: null,
  qty: 0,
  price: 0,
});

const insertProduct = async () => {
  try {
    const { data } = await axios.post("store", form.value);
    console.log(data);
    form.value = { product: null, qty: 0, price: 0 }; // Reset form
    alert("Product inserted successfully!");
  } catch (error) {
    console.error("Error inserting product:", error.response?.data || error.message);
    alert("Error inserting product:", error.response);
  }
};
</script>
