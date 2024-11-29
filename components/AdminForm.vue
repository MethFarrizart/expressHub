<template>
  <div>
    <div class="main-content">
      <div class="container mt-[70px]">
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
                  {{ $t("add") }}
                </button>
              </div>

              <!-- set refresh button to refresh item -->
              <div v-if="props.refreshButton">
                <button
                  class="main-btn flex w-auto gap-2 px-3 py-1"
                  @click="emit('refreshPage')"
                >
                  <Icon name="bi-arrow-clockwise"></Icon>
                  <span> {{ $t("refresh") }}</span>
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
                  {{ $t("filter") }}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- table Data -->
      <div class="container mt-5">
        <div class="row">
          <div class="bg-white p-4 border shadow" style="border-radius: 15px">
            <div class="flex justify-between mt-2">
              <div class="flex gap-1">

                <!-- set pagination amount -->
                <div class="relative inline-block text-left bg-primary_color rounded-[15px]">
                  <div
                    @click="togglePagination"
                    class="flex hover:bg-hover_background w-full text-white gap-2 px-3 py-2 text-sm font-semibold rounded-[15px]">
                    <input
                      type="submit"
                      id="menu-button"
                      v-model="props.pagination.per_page"
                     >
                    </input>

                    <Icon name="ic:baseline-arrow-drop-down" class="-mt-1"></Icon>
                  </div>
                  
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
                      @click="emit('showRowsByPage', pages)"
                    >
                      <div class="p-2">{{ pages }}</div>
                    </div>
                  </div>
                </div>

                <!-- set sort By label when sortable == true -->
                <div class="relative inline-block text-left bg-primary_color rounded-[15px]">
                  <div
                    @click="toggleSortable"
                    class="flex hover:bg-hover_background w-full text-white gap-2 px-1 py-2 text-sm font-semibold rounded-[15px]">
                    <input
                      type="submit"
                      id="menu-button"
                      v-if="props.enableSort"
                      v-model="props.sortBy"
                    >
                   {{ props.sortBy == ''
                      ? $t('sort')
                      : $t('sort_by') + ' : ' + `${sortByLabel}`}}
                    </input>

                    <Icon name="ic:baseline-arrow-drop-down" class="-mt-1"></Icon>
                  </div>
                  
                  <div
                    v-if="sortableValue"
                    class="max-h-64 overflow-y-auto absolute left-0 z-10 w-52 mt-2 origin-top-right rounded-lg bg-white shadow-lg ring-1 ring-black/5 focus:outline-none"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                    tabindex="-1"
                  >

                    <div class="py-1 px-2 w-100">
                      <div class="hover:bg-gray-100 cursor-pointer p-2" @click="resetFilterSort">
                        {{ $t("reset") }}
                      </div>
                      <div
                        class="hover:bg-gray-100 cursor-pointer"
                        role="none"
                        v-for="(sortByOption, index) in sortByOptions" :key="index"
                        @click="clickSortByOption(sortByOption.key, sortByOption.label)"
                      >
                        <div class="p-2"> {{ sortByOption.label }}</div>
                      </div>
                    </div>
                  </div>
                </div>


                <!-- <b-dropdown
                  v-if="props.enableSort"
                  v-model="props.sortBy"
                  variant="outline-muted"
                  size="sm"
                  class="main-dropdown text-white"
                  :text="
                    props.sortBy == ''
                      ? $t('sort')
                      : $t('sort_by') + ' : ' + `${sortByLabel}`
                  "
                  menu-class="scrollingDropDown"
                >
                  <b-dropdown-item @click="resetFilterSort">
                    <div class="p-1">
                      {{ $t("reset") }}
                    </div>
                  </b-dropdown-item>

                  <div v-for="(sortByOption, index) in sortByOptions" :key="index">
                    <b-dropdown-item
                      style="font-size: 17px"
                      @click="clickSortByOption(sortByOption.key, sortByOption.label)"
                    >
                      <div class="p-1">
                        {{ sortByOption.label }}
                      </div>
                    </b-dropdown-item>
                  </div>
                </b-dropdown> -->

                <!-- set sort Type options ASC <=> DESC -->
                <!-- <b-dropdown
                  v-if="props.sortBy"
                  size="sm"
                  variant="outline-muted"
                  class="main-dropdown text-white"
                  :text="props.sortType == 'asc' ? $t('ascending') : $t('descending')"
                >
                  <b-dropdown-item
                    style="font-size: 17px"
                    @click="clickChangeSortType('asc')"
                  >
                    <div class="p-1">
                      {{ $t("ascending") }}
                    </div>
                  </b-dropdown-item>

                  <b-dropdown-item
                    style="font-size: 17px"
                    @click="clickChangeSortType('desc')"
                  >
                    <div class="p-1">
                      {{ $t("descending") }}
                    </div>
                  </b-dropdown-item>
                </b-dropdown> -->
              </div>

              <div class="d-flex gap-2">
                <!-- set search box -->
                <div v-if="props.setSearchBox">
                  <b-form>
                    <b-form-input
                      :placeholder="$t('search')"
                      type="text"
                      @input="emit('filterSearch')"
                      v-model="props.filter.search"
                      class="searchBox"
                    >
                    </b-form-input>
                  </b-form>
                </div>

                <!-- printPDF -->
                <div v-if="props.isSetprintPDF">
                  <b-button class="main-btn d-flex gap-2" @click="emit('printPDF')">
                    <i class="bi bi-printer"></i>
                    {{ $t("print") }}
                  </b-button>
                </div>
              </div>
            </div>

            <!-- table -->
            <b-table
              class="mt-3 custom-table"
              hover
              no-border-collapse
              :head-variant="props.green"
              responsive
              no-local-sorting
              :fields="props.tableHeader"
              :items="props.tableData"
              select-mode="single"
              selected-variant="active"
              tbody-tr-class="padding-item"
              thead-tr-class="header-style"
              :empty-text="$t('there_are_no_records_to_show')"
              show-empty
            >
              <!-- loop slot in template from header -->
              <!-- <template
                  v-for="slot in props.tableHeader"
                  v-slot:[`cell.${slot.key}`]="{ row }"
                >
                  <slot :name="`cell.${slot.key}`" :row="row" />
                </template> -->
            </b-table>

            <!-- pagination -->
            <div class="row">
              <b-col cols="2">
                {{ props.pagination.from }} -
                {{ props.pagination.to }}
                {{ $t("of") }}
                {{ props.pagination.total_rows }}
              </b-col>

              <b-col cols="10">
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
                      <i class="bi bi-chevron-bar-left"></i>
                    </template>
                    <template #prev-text>
                      <i class="bi bi-chevron-left"></i>
                    </template>
                    <template #next-text>
                      <i class="bi bi-chevron-right"></i>
                    </template>
                    <template #last-text>
                      <i class="bi bi-chevron-bar-right"></i>
                    </template>
                  </b-pagination>
                </div>
              </b-col>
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

  sortBy: {
    type: String,
    default: null,
  },
  sortType: {
    type: String,
    default: "desc",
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

const setFilterCollapseIcon = ref(false);
const pageOptions = ref([10, 20, 30, 40, 50, 100]);
const sortByLabel = ref(null);

const paginationValue = ref(false);
const sortableValue = ref(false); 

onMounted(() => {
  sortByLabel.value = props.sortBy ? JSON.stringify($t(props.sortBy)) : "";
});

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

const toggleSortable = () => {
  sortableValue.value =!sortableValue.value;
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
