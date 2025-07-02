<template>
  <div>
    <div class="main-content">
      <div class="container-fluid mt-[70px]">
        <div
          class="bg-white p-4 shadow-lg rounded-[15px] border-t-[3px] border-primary_color"
        >
          <div class="flex justify-between pt-3">
            <div class="flex gap-4">
              <div class="text-[1rem]">
                <!-- set Icon through sidebar module icon -->
                <Icon
                  :name="`${props.iconName}`"
                  class="text-[5rem] text-primary_color"
                ></Icon>
              </div>
              <p class="text-[1.25rem] font-bold">
                <!-- set title through sidebar module name -->
                {{ props.title }}
              </p>
            </div>
            <div class="flex gap-2">
              <!-- set button to add item -->
              <div v-if="props.setButtonAddItem">
                <button
                  class="flex main-btn gap-2 w-auto px-3 py-1"
                  @click="emit('addItem')"
                >
                  <Icon name=" bi-plus-circle"></Icon>
                  {{ t("add") }}
                </button>
              </div>

              <!-- set refresh button to refresh item -->
              <div v-if="props.refreshButton">
                <button
                  class="main-btn flex w-auto gap-2 px-3 py-1"
                  @click="emit('refreshPage')"
                >
                  <Icon name="bi-arrow-clockwise"></Icon>
                  <span> {{ t("refresh") }}</span>
                </button>
              </div>

              <!-- set filter collapse -->
              <div
                @click="toggleFilterCollapse"
                v-if="props.setFilterCollapse"
                class="text-lg border-0 cursor-pointer"
              >
                <Icon name="bi-filter" class="text-primary_color"></Icon>
              </div>
            </div>
          </div>

          <!-- Collapse filter -->
          <div v-if="setFilterCollapseIcon" class="mt-5">
            <div class="w-100 rounded-lg overflow-hidden border-[1px] shadow-md p-3">
              <slot name="filterData"></slot>

              <div align="right">
                <button
                  v-if="props.setFilterButton"
                  class="main-btn w-auto px-4 py-1"
                  @click="emit('getDataByFilter')"
                >
                  {{ t("filter") }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- table Data -->
      <div class="container-fluid mt-5">
        <div class="row">
          <div class="bg-white p-4 border shadow-lg rounded-[15px]">
            <div class="flex justify-between mt-2">
              <div class="flex gap-1">
                <!-- set pagination amount -->
                <div
                  class="relative inline-block text-left bg-primary_color rounded-[15px]"
                  ref="refPaginations"
                >
                  <div
                    @click="togglePagination"
                    class="flex hover:bg-hover_background w-full text-white gap-2 px-3 py-2 text-sm font-semibold rounded-[15px]"
                  >
                    <input
                      type="submit"
                      id="menu-button"
                      v-model="props.pagination.per_page"
                    />

                    <Icon name="ic:baseline-arrow-drop-down" class="-mt-1"></Icon>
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
                      v-if="paginationValue"
                      class="absolute left-0 z-10 w-40 mt-2 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="menu-button"
                      tabindex="-1"
                    >
                      <div
                        class="py-1 px-2 hover:bg-gray-100 cursor-pointer"
                        role="none"
                        v-for="(pages, index) in pageOptions"
                        :key="index"
                        @click="
                          emit('showRowsByPage', pages);
                          handleDropItemClick();
                        "
                      >
                        <div class="p-2">{{ pages }}</div>
                      </div>
                    </div>
                  </transition>
                </div>

                <!-- set sort By label when sortable == true -->
                <div
                  class="relative inline-block text-left bg-primary_color rounded-[15px]"
                  ref="refSortBy"
                >
                  <div
                    @click="toggleSortable"
                    class="flex hover:bg-hover_background w-full text-white gap-2 px-1 py-2 text-sm font-semibold rounded-[15px]"
                  >
                    <input
                      type="submit"
                      id="menu-button"
                      v-if="props.enableSort"
                      v-model="props.sortBy"
                    />

                    <div class="cursor-default">
                      {{
                        props.sortBy == ""
                          ? t("sort")
                          : t("sort_by") + " : " + `${sortByLabel}`
                      }}
                    </div>

                    <Icon name="ic:baseline-arrow-drop-down" class="-mt-1"></Icon>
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
                      v-if="sortableValue"
                      class="max-h-64 overflow-y-auto absolute left-0 z-10 w-52 mt-2 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="menu-button"
                      tabindex="-1"
                    >
                      <div
                        class="py-1 px-2 hover:bg-gray-100 cursor-pointer"
                        role="none"
                        @click="
                          resetFilterSort();
                          handleDropItemClick();
                        "
                      >
                        <div class="p-2">
                          {{ t("reset") }}
                        </div>
                      </div>

                      <div
                        class="hover:bg-gray-100 cursor-pointer py-1 px-2"
                        role="none"
                        v-for="(sortByOption, index) in sortByOptions"
                        :key="index"
                        @click="
                          clickSortByOption(sortByOption.key, sortByOption.label);
                          handleDropItemClick();
                        "
                      >
                        <div class="p-2">
                          {{ sortByOption.label }}
                        </div>
                      </div>
                    </div>
                  </transition>
                </div>

                <!-- set sort Type options ASC <=> DESC -->
                <div
                  class="relative inline-block text-left bg-primary_color rounded-[15px]"
                  ref="refSortType"
                >
                  <div
                    @click="toggleSortType"
                    class="flex hover:bg-hover_background w-full text-white gap-2 px-3 py-2 text-sm font-semibold rounded-[15px]"
                  >
                    <input
                      type="submit"
                      id="menu-button"
                      v-if="props.sortBy"
                      v-model="props.sortType"
                      class="cursor-pointer"
                    />

                    <div class="cursor-default">
                      {{ props.sortType == "asc" ? t("ascending") : t("descending") }}
                    </div>

                    <Icon name="ic:baseline-arrow-drop-down" class="-mt-1"></Icon>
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
                      v-if="sortTypeValue"
                      class="max-h-64 overflow-y-auto absolute left-0 z-10 w-36 mt-2 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                      role="menu"
                      aria-orientation="vertical"
                      aria-labelledby="menu-button"
                      tabindex="-1"
                    >
                      <div
                        class="py-1 px-2 hover:bg-gray-100 cursor-pointer"
                        role="none"
                        @click="
                          clickChangeSortType('asc');
                          handleDropItemClick();
                        "
                      >
                        <div class="p-2">
                          {{ t("ascending") }}
                        </div>
                      </div>

                      <div
                        class="py-1 px-2 hover:bg-gray-100 cursor-pointer"
                        role="none"
                        @click="
                          clickChangeSortType('desc');
                          handleDropItemClick();
                        "
                      >
                        <div class="p-2">
                          {{ t("descending") }}
                        </div>
                      </div>
                    </div>
                  </transition>
                </div>
              </div>

              <div class="flex gap-2">
                <!-- set search box -->
                <div v-if="props.setSearchBox" class="relative">
                  <input
                    :placeholder="t('search')"
                    type="text"
                    @input="emit('filterSearch')"
                    v-model="props.filter.search"
                    class="rounded-xl h-[30px] border-[1px] px-3 border-primary_color focus:outline-primary_color text-[13] shadow-none"
                  />
                  <!-- Search Icon -->
                  <div
                    class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  >
                    <Icon name="bi-search" class="w-4 h-4"></Icon>
                  </div>
                </div>

                <!-- printPDF -->
                <div v-if="props.isSetprintPDF">
                  <b-button
                    class="main-btn px-4 py-1 flex gap-2"
                    @click="emit('printPDF')"
                  >
                    <i class="bi bi-printer"></i>
                    {{ t("print") }}
                  </b-button>
                </div>
              </div>
            </div>

            <div class="overflow-x-scroll snap-x">
              <table class="rounded-t-[15px] mt-5 snap-end w-full">
                <thead class="leading-10 bg-primary_color text-white">
                  <tr>
                    <!-- table header -->
                    <th
                      v-for="header in props.tableHeader"
                      :key="header.key"
                      :class="[header.class]"
                    >
                      {{ header.label }}
                    </th>
                  </tr>
                </thead>
                <tbody class="leading-[3rem]">
                  <!-- table data -->
                  <tr
                    v-for="item in props.tableData"
                    :key="item.id"
                    class="hover:bg-gray-200 border"
                  >
                    <slot
                      v-for="header in props.tableHeader"
                      :key="header.key"
                      :name="`cell(${header.key})`"
                      v-bind="{ ...header, item }"
                    >
                      <td :class="[header.class]">
                        {{ item[header.key] }}
                      </td>
                    </slot>
                  </tr>
                </tbody>
              </table>
            </div>

            <!-- pagination -->
            <div class="row">
              <div class="flex items-center justify-center mt-5">
                <!-- Previous Button -->

                <button
                  @click="goToNumberFirstPage(props.pagination.current_page)"
                  :disabled="currentPage === 1"
                  class="pagination text-[10px]"
                >
                  <Icon name="bi-chevron-bar-left"></Icon>
                </button>

                <button
                  @click="goToPage(currentPage - 1)"
                  :disabled="currentPage === 1"
                  class="pagination text-[10px]"
                >
                  <Icon name="bi-chevron-left"></Icon>
                </button>

                <!-- Page Numbers -->
                <div class="flex gap-2">
                  <!-- Page 1 -->
                  <button
                    v-if="shouldShowPage(props.pagination.current_page)"
                    @click="goToPage(props.pagination.current_page)"
                    :class="getButtonClasses(props.pagination.current_page)"
                  >
                    {{ props.pagination.current_page }}
                  </button>

                  <!-- Ellipses before the first visible range -->
                  <span v-if="startRange > 2" class="px-3 select-none"> ... </span>

                  <!-- Pages in the visible range -->
                  <button
                    v-for="page in visiblePages"
                    :key="page"
                    @click="goToPage(page)"
                    :class="getButtonClasses(page)"
                  >
                    {{ page }}
                  </button>

                  <!-- Ellipses after the last visible range -->
                  <span v-if="endRange < totalPages - 1" class="px-3 select-none">
                    ...
                  </span>

                  <!-- Last Page -->
                  <button
                    v-if="shouldShowPage(totalPages)"
                    @click="goToPage(totalPages)"
                    :class="getButtonClasses(totalPages)"
                  >
                    {{ totalPages }}
                  </button>
                </div>

                <!-- Next Button -->
                <button
                  @click="goToPage(currentPage + 1)"
                  :disabled="currentPage === totalPages"
                  class="pagination text-[10px]"
                >
                  <Icon name="bi-chevron-right"></Icon>
                </button>

                <button
                  @click="goToPage(currentPage + 1)"
                  :disabled="currentPage === totalPages"
                  class="pagination text-[10px]"
                >
                  <Icon name="bi-chevron-bar-right"></Icon>
                </button>
              </div>

              <!-- <b-col cols="10">
                <div class="overflow-auto">
                  <b-pagination
                    align="center"
                    v-model="props.pagination.current_page"
                    :total-rows="props.pagination.total_rows"
                    :per-page="props.pagination.per_page"
                    pills
                    size="sm"
                    @input="emit('clickPagination')"
                  >
                    <template #first-text>
                      <Icon name="bi-chevron-bar-left"></Icon>
                    </template>
                    <template #prev-text>
                      <Icon name="bi-chevron-left"></Icon>
                    </template>
                    <template #next-text>
                      <Icon name="bi-chevron-right"></Icon>
                    </template>
                    <template #last-text>
                      <Icon name="bi-chevron-bar-right"></Icon>
                    </template>
                  </b-pagination>
                </div>
              </b-col> -->
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, defineProps, defineEmits } from "vue";
const { t } = useI18n();

const props = defineProps({
  pagination: {
    type: Object,
    default: () => ({}),
  },

  green: {
    type: String,
    default: "#00826c",
  },

  iconName: {
    type: String,
    default: "",
  },

  filter: {
    type: Object,
    default: {},
  },

  title: {
    type: String,
    default: "",
  },

  isSetprintPDF: {
    type: Boolean,
    default: false,
  },

  setButtonAddItem: {
    type: Boolean,
    default: false,
  },
  refreshButton: {
    type: Boolean,
    default: false,
  },
  setFilterCollapse: {
    type: Boolean,
    default: false,
  },

  tableHeader: {
    type: Array,
    default: () => [],
  },
  tableData: {
    type: Array,
    default: [],
  },

  enableSort: {
    type: Boolean,
    default: false,
  },

  class: {
    type: String,
    default: "",
  },

  sortBy: {
    type: String,
    default: null,
  },
  sortType: {
    type: String,
    default: null,
  },
  setButtonAction: {
    type: Boolean,
    default: false,
  },
  setSearchBox: {
    type: Boolean,
    default: false,
  },

  setFilterButton: {
    type: Boolean,
    default: false,
  },
});

const currentPage = ref(props.pagination.current_page); // Current page
const totalPages = ref(props.pagination.per_page); // Total number of pages

const setFilterCollapseIcon = ref(false);
const pageOptions = ref([10, 20, 30, 40, 50, 100]);
const sortByLabel = ref(null);

const paginationValue = ref(false);
const sortableValue = ref(false);
const sortTypeValue = ref(false);

const refPaginations = ref(null);
const refSortBy = ref(null);
const refSortType = ref(null);

onMounted(() => {
  sortByLabel.value = props.sortBy ? JSON.stringify(t(props.sortBy)) : "";
  document.addEventListener("click", handleClick);
});

// Determines the visible page range (window size = 5)
const visiblePages = computed(() => {
  const range = [];
  const windowSize = 3;
  const start = Math.max(2, currentPage.value - Math.floor(windowSize / 2));
  const end = Math.min(totalPages.value - 1, start + windowSize - 1);

  for (let i = start; i <= end; i++) {
    range.push(i);
  }

  return range;
});

// Start and end of visible range for ellipses
const startRange = computed(() => visiblePages.value[0]);
const endRange = computed(() => visiblePages.value[visiblePages.value.length - 1]);

const sortByOptions = computed(() => {
  return props.tableHeader.filter((arr) => arr.sortable == true);
});

watch(
  () => props.setButtonAction,
  (val) => {
    if (val) {
      props.tableHeader.unshift({
        label: t("action"),
        key: "action",
        sortable: false,
      });
    } else {
      const indexActionHeader = props.tableHeader.findIndex(
        (item) => item.key === "action"
      );
      if (indexActionHeader > -1) {
        props.tableHeader.splice(indexActionHeader, 1);
      }
    }
  },
  { immediate: true, deep: true }
);

const emit = defineEmits([
  "addItem",
  "refreshPage",
  "filterSearch",
  "clickPagination",
  "showRowsByPage",
  "getDataByFilter",
  "update:sortBy",
  "update:sortType",
  "sortChange",
  "printPDF",
]);

const handleClick = (event) => {
  if (refPaginations.value && !refPaginations.value.contains(event.target)) {
    paginationValue.value = false;
  }

  if (refSortBy.value && !refSortBy.value.contains(event.target)) {
    sortableValue.value = false;
  }

  if (refSortType.value && !refSortType.value.contains(event.target)) {
    sortTypeValue.value = false;
  }
};

const handleDropItemClick = () => {
  paginationValue.value = false;
  sortableValue.value = false;
  sortTypeValue.value = false;
};

// Utility to check if a page should always show
const shouldShowPage = (page) =>
  page === 1 || page === totalPages.value || visiblePages.value.includes(page);

// Navigate to a specific page
const goToPage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page;
  }
};

// Dynamic classes for buttons
const getButtonClasses = (page) => {
  return [
    "pagination",
    page === currentPage.value
      ? "bg-blue-500 text-white border-blue-500"
      : "bg-white text-gray-700 border-gray-300",
  ];
};

const goToNumberFirstPage = (current_page) => {
  return [
    "pagination",
    current_page
      ? "bg-blue-500 text-white border-blue-500"
      : "bg-white text-gray-700 border-gray-300",
  ];
};

const toggleSortable = () => {
  sortableValue.value = !sortableValue.value;
};

const toggleSortType = () => {
  sortTypeValue.value = !sortTypeValue.value;
};

const toggleFilterCollapse = () => {
  setFilterCollapseIcon.value = !setFilterCollapseIcon.value;
};

const togglePagination = () => {
  paginationValue.value = !paginationValue.value;
};

const clickSortByOption = (key, label) => {
  sortByLabel.value = label;
  emit("update:sortBy", key);
  emit("sortChange");
};

const clickChangeSortType = (type) => {
  emit("update:sortType", type);
  emit("sortChange");
};

const resetFilterSort = () => {
  sortByLabel.value = "";
  emit("update:sortBy", null);
  emit("update:sortType", "desc");
  emit("sortChange");
};
</script>

<style scoped>
:deep(.table.b-table > thead > tr > [aria-sort="none"]) {
  background-image: none;
}

:deep(.table.b-table > thead > tr > [aria-sort="ascending"]) {
  background-image: none;
}

:deep(.table.b-table > thead > tr > [aria-sort="descending"]) {
  background-image: none;
}
</style>

//
<script setup>
// import { ref, reactive, onMounted, computed, watch } from "vue";
// import { useDateTime } from "@/composables/useDateTime";
// import { useI18n } from "vue-i18n";

// const { typingTimer, doneTypingInterval } = useDateTime();
// const { t } = useI18n();

// const sortType = ref("desc");
// const sortBy = ref(null);
// const items = ref([]);
// const modalType = 0;

// const pagination = ref({
//   current_page: 1,
//   per_page: 10,
//   total_rows: 0,
//   from: 0,
//   to: 0,
// });

// const filter = ref({
//   search: null,
//   status_id: null,
//   location_id: null,
//   approved_by: null,
//   start_date: null,
//   end_date: null,
// });

// const headers = reactive([
//   // {
//   //   key: "image",
//   //   label: t("image"),
//   //   sortable: false,
//   //   class: "center",
//   // },
//   // {
//   //   key: "seller_name",
//   //   label: t("seller_name"),
//   //   sortable: true,
//   //   class: "left",
//   // },
//   // {
//   //   key: "store_name",
//   //   label: t("store_name"),
//   //   sortable: true,
//   //   class: "left",
//   // },
//   // {
//   //   key: "gender",
//   //   label: t("gender"),
//   //   sortable: true,
//   //   class: "center",
//   // },
//   // {
//   //   key: "dob",
//   //   label: t("date_of_birth"),
//   //   sortable: true,
//   //   class: "center",
//   // },
//   // {
//   //   key: "phone_number",
//   //   label: t("phone_number"),
//   //   sortable: true,
//   //   class: "left",
//   // },

//   // {
//   //   key: "status_id",
//   //   label: t("status"),
//   //   sortable: true,
//   //   class: "center",
//   // },
//   // {
//   //   key: "approved_by",
//   //   label: t("approved_by"),
//   //   sortable: true,
//   //   class: "left",
//   // },
//   // {
//   //   key: "updated_by",
//   //   label: t("updated_by"),
//   //   sortable: true,
//   //   class: "center",
//   // },
//   // {
//   //   key: "active",
//   //   label: t("action"),
//   //   sortable: true,
//   //   class: "center",
//   // },
//   // {
//   //   key: "created_at",
//   //   label: t("date_time_requested"),
//   //   sortable: true,
//   //   class: "center",
//   // },

//   {
//     key: "name",
//     label: t("name"),
//     sortable: true,
//     class: "center",
//   },

//   {
//     key: "qty",
//     label: t("qty"),
//     sortable: true,
//     class: "center",
//   },

//   {
//     key: "price",
//     label: t("price"),
//     sortable: true,
//     class: "center",
//   },
// ]);

// onMounted(() => {
//   get();
// });

// const get = async () => {
//   const data = await $fetch("/api/get");
//   items.value = data.data;
// };

// const showRowsByPage = (pages) => {
//   pagination.value.per_page = pages;
//   get();
// };

// const searchFilter = (query) => {
//   clearTimeout(typingTimer);
//   if (query !== null) {
//     typingTimer = setTimeout(() => {
//       filter.value.search = query.trim();
//       get();
//     }, doneTypingInterval);
//   }
// };

// const resetAll = () => {
//   get();
// };

// const onDeleteItem = async (item) => {};

// const onConfirmItem = async (item) => {};
//
</script>
