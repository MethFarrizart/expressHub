<template>
  <div>
    <div class="flex justify-center mt-2" ref="dropdown">
      <div
        @click="toggleActionButton"
        class="main-dropdown flex hover:bg-hover_background text-white gap-x-1 p-1 text-sm font-semibold rounded-[15px]"
      >
        <Icon name="bi-gear-fill"></Icon>
        <Icon name="ic:baseline-arrow-drop-down"></Icon>
      </div>

      <transition
        enter-active-class="transition ease-out duration-200"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition ease-in duration-150"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-if="toggleButton"
          class="absolute left-10 z-10 w-52 mt-10 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5"
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
          tabindex="-1"
        >
          <div
            class="px-2 hover:bg-gray-100 cursor-pointer"
            role="none"
            v-if="props.updateAction"
            @click="
              emit('updateItem');
              handleDropDownClick();
            "
          >
            <div class="p-1 flex gap-4">
              <Icon class="mt-3 text-primary_color" name="bi-pencil-square"></Icon>
              <span>{{ $t("update") }}</span>
            </div>
          </div>
          <div
            class="px-2 hover:bg-gray-100 cursor-pointer"
            role="none"
            v-if="props.deleteAction"
            @click="
              emit('deleteItem');
              handleDropDownClick();
            "
          >
            <div class="p-1 flex gap-4">
              <Icon class="mt-3 text-red" name="bi-trash"></Icon>
              <span>{{ $t("delete") }}</span>
            </div>
          </div>

          <div
            class="px-2 hover:bg-gray-100 cursor-pointer"
            role="none"
            v-if="props.showAction"
            @click="
              emit('showItem');
              handleDropDownClick();
            "
          >
            <div class="p-1 flex gap-4">
              <Icon class="mt-3 text-bootstrap_primary_color" name="bi-eye"></Icon>
              <span>{{ $t("show") }}</span>
            </div>
          </div>

          <div
            class="px-2 hover:bg-gray-100 cursor-pointer"
            role="none"
            v-if="props.confirmAction"
            @click="
              emit('confirmItem');
              handleDropDownClick();
            "
          >
            <div class="p-1 flex gap-4">
              <Icon class="mt-3 text-primary_color" name="bi-shield-shaded"></Icon>
              <span>{{ $t("confirm") }}</span>
            </div>
          </div>

          <div
            class="px-2 hover:bg-gray-100 cursor-pointer"
            role="none"
            v-if="props.recoverAction"
            @click="
              emit('recoverItem');
              handleDropDownClick();
            "
          >
            <div class="p-1 flex gap-4">
              <Icon class="mt-3 text-primary_color" name="bi-arrow-repeat"></Icon>
              <span>{{ $t("recover") }}</span>
            </div>
          </div>
        </div>
      </transition>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineEmits, defineProps } from "vue";

const toggleButton = ref(false);
const dropdown = ref("");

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

const toggleActionButton = () => {
  toggleButton.value = !toggleButton.value;
};

const handleOutsideClick = (event) => {
  if (dropdown.value && !dropdown.value.contains(event.target)) {
    toggleButton.value = false;
  }
};

const handleDropDownClick = () => {
  toggleButton.value = false;
};

onMounted(() => {
  document.addEventListener("click", handleOutsideClick);
});

onUnmounted(() => {
  document.removeEventListener("click", handleOutsideClick);
});
</script>
