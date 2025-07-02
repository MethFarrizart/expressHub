<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>

  <!-- <div class="w-full">
    <form class="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> Product </label>
        <input class="inputBox" type="text" v-model="form.name" />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> qty </label>
        <input class="inputBox" type="number" v-model="form.qty" />
      </div>

      <div class="mb-4">
        <label class="block text-gray-700 text-sm font-bold mb-2"> price </label>
        <input class="inputBox" type="number" v-model="form.price" />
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

  <div v-for="(item, index) in items" :key="index">
    <div>
      <div>{{ item.name }}</div>
      <div>{{ item.qty }}</div>
      <div>{{ item.price }}</div>
    </div>
    <br />
  </div> -->

  <!-- <div>{{ counterStore.count }} {{ counterStore.testCount }}</div>
  <div>
    <button @click="counterStore.increment(counterStore.count)">Increment</button>
  </div> -->
</template>

<script setup lang="ts">
// import { useCounter } from "~/store/counter";
// const counterStore = useCounter();

// const test = (): number => {
//   return 24;
// };

// import { ref, onMounted } from "vue";
// import axios from "axios";

// onMounted(() => {
//   fetchItems();
// });

// const form = ref({
//   name: null,
//   qty: 0,
//   price: 0,
// });

// const items = ref([]);

// const insertProduct = async () => {
//   try {
//     const { data } = await $fetch("/api/store", {
//       method: "POST",
//       body: form.value,
//     });

//     // push array to items to add new item
//     items.value.push({
//       name: form.value.name,
//       qty: form.value.qty,
//       price: form.value.price,
//     });

//     resetData();

//     console.log(data);
//   } catch (error) {
//     console.error("Error inserting product:", error.response?.data || error.message);
//     alert("Error inserting product:", error.response);
//   }
// };

// const fetchItems = async () => {
//   const data = await $fetch("/api/get");
//   items.value = data.data;
// };

// const resetData = async () => {
//   form.value = { product: null, qty: 0, price: 0 }; // Reset form
// };
</script>
