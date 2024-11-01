<template>
  <div>
    <b-dropdown
      class="main-dropdown text-white"
      variant="outline-muted"
      style="width: 55px"
      size="sm"
    >
      <template #button-content>
        <i class="mb-1 text-white bi bi-gear-fill"></i>
      </template>
      <!-- update button -->
      <b-dropdown-item
        v-if="props.updateAction"
        type="button"
        @click="emit('updateItem')"
        style="font-size: 17px"
      >
        <div class="d-flex gap-4 p-1 mt-1">
          <i variant="success" class="mt-1 bi bi-pencil-square"></i>
          <span> {{ $t("update") }}</span>
        </div>
      </b-dropdown-item>

      <!-- delete button -->
      <b-dropdown-item
        v-if="props.deleteAction"
        type="button"
        @click="emit('deleteItem')"
        style="font-size: 17px"
      >
        <div class="d-flex gap-4 p-1 mt-2">
          <i variant="danger" class="mt-1 bi bi-trash"></i>
          <span>{{ $t("delete") }}</span>
        </div>
      </b-dropdown-item>

      <!-- show button -->
      <b-dropdown-item
        v-if="props.showAction"
        type="button"
        @click="emit('showItem')"
        style="font-size: 17px"
      >
        <div class="d-flex gap-4 p-1 mt-2">
          <i variant="info" class="mt-1 bi bi-eye"></i>
          <span>{{ $t("show") }}</span>
        </div>
      </b-dropdown-item>

      <!-- confirm button -->
      <b-dropdown-item
        v-if="props.confirmAction"
        type="button"
        @click="emit('confirmItem')"
        style="font-size: 17px"
      >
        <div class="d-flex gap-4 p-1 mt-2">
          <i variant="success" class="mt-1 bi bi-shield-shaded"></i>
          <span>{{ $t("confirm") }}</span>
        </div>
      </b-dropdown-item>

      <!-- recover admin button -->
      <b-dropdown-item
        v-if="props.recoverAction"
        type="button"
        @click="emit('recoverItem')"
        style="font-size: 17px"
      >
        <div class="d-flex gap-4 p-1 mt-2">
          <i variant="success" class="mt-1 bi bi-arrow-repeat"></i>
          <span>{{ $t("recover") }}</span>
        </div>
      </b-dropdown-item>
    </b-dropdown>
  </div>
</template>

<script setup>
import { defineEmits, defineProps } from "vue";

const props = defineProps({
  updateAction: {
    type: Boolean,
    default: false,
  },
  deleteAction: {
    type: Boolean,
    default: false,
  },
  showAction: {
    type: Boolean,
    default: false,
  },
  confirmAction: {
    type: Boolean,
    default: false,
  },

  recoverAction: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits([
  "deleteItem",
  "updateItem",
  "showItem",
  "confirmItem",
  "recoverItem",
]);
</script>
