import { defineStore } from "pinia";

export const useCounter = defineStore("counter", {
  state: () => ({
    count: 2,
  }),

  getters: {
    testCount: (state) => state.count * 20,
  },

  actions: {
    increment(amount) {
      this.count += amount;
    },
  },
});
