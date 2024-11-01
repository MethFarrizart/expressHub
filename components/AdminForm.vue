<template>
  <div>
    <div class="main-content">
      <div class="container-fluid" style="margin-top: 100px">
        <div
          class="bg-white p-4 shadow"
          style="border-radius: 15px; border-top: 3px solid #00826c"
        >
          <div class="d-flex justify-content-between pt-3">
            <div class="d-flex gap-4 flex-md-row">
              <div class="pt-1 title_icon">
                <!-- set Icon through sidebar module icon -->
                <i
                  :class="`bi bi-${props.iconName}`"
                  :style="{ fontSize: '2rem', color: '#00826c' }"
                ></i>
              </div>
              <p style="font-weight: bold" class="title_module">
                <!-- set title through sidebar module name -->
                {{ props.title }}
              </p>
            </div>
            <div class="d-flex gap-2">
              <!-- set button to add item -->
              <div v-if="props.setButtonAddItem">
                <b-button
                  class="main-btn text-white d-flex gap-2"
                  @click="emit('addItem')"
                >
                  <i class="bi bi-plus-circle"></i>
                  {{ $t("add") }}
                </b-button>
              </div>

              <!-- set refresh button to refresh item -->
              <div v-if="props.refreshButton">
                <b-button class="main-btn d-flex gap-2" @click="emit('refreshPage')">
                  <i class="bi bi-arrow-clockwise"></i>
                  {{ $t("refresh") }}
                </b-button>
              </div>

              <!-- set filter collapse -->
              <div
                v-if="props.setFilterCollapse"
                class="h3"
                style="border: 0"
                data-bs-toggle="collapse"
                href="#collapse-filter"
                role="button"
                aria-expanded="false"
                aria-controls="collapse-filter"
              >
                <i class="bi bi-filter" style="color: #00826c"></i>
              </div>
            </div>
          </div>

          <!-- Collapse filter -->
          <div class="collapse" id="collapse-filter">
            <b-card>
              <slot name="filterData"></slot>

              <div align="right">
                <b-button
                  v-if="props.selFilterButton"
                  class="main-btn d-flex justify-content-end"
                  @click="emit('getDataByFilter')"
                >
                  {{ $t("filter") }}
                </b-button>
              </div>
            </b-card>
          </div>
        </div>
      </div>

      <div class="container-fluid" style="margin-top: 20px">
        <div class="row">
          <div>
            <div class="bg-white p-4 border shadow" style="border-radius: 15px">
              <div class="seperate-filter mt-2">
                <div class="d-flex gap-1">
                  <!-- set pagination amount -->
                  <b-dropdown
                    v-model="props.pagination.per_page"
                    size="sm"
                    class="w-auto main-dropdown text-white"
                    :text="`${props.pagination.per_page}`"
                    variant="outline-muted"
                  >
                    <b-dropdown-item
                      v-for="(pages, index) in pageOptions"
                      :key="index"
                      style="font-size: 17px"
                      @click="emit('showRowsByPage', pages)"
                    >
                      <div class="p-2">{{ pages }}</div>
                    </b-dropdown-item>
                  </b-dropdown>

                  <!-- set sort By label when sortable == true -->
                  <b-dropdown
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
                    <b-dropdown-item @click="emit('resetFilterSort')">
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
                  </b-dropdown>

                  <!-- set sort Type options ASC <=> DESC -->
                  <b-dropdown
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
                  </b-dropdown>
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
                :head-variant="green"
                responsive
                no-local-sorting
                :fields="props.tableHeader"
                :items="props.tableData"
                selectable
                select-mode="single"
                selected-variant="active"
                tbody-tr-class="padding-item"
                thead-tr-class="header-style"
                :empty-text="$t('there_are_no_records_to_show')"
                show-empty
              >
                <!-- loop slot in template from header -->
                <!-- <template v-for="slot in Object.keys($scopedSlots)" v-slot:[slot]="row">
                  <slot :name="slot" v-bind="row" />
                </template> -->
              </b-table>

              <!-- calculate footer -->
              <b-table-simple borderless>
                <b-tbody>
                  <b-tr>
                    <b-td v-for="(obj, item) in props.tableHeader" :key="item">
                      <template v-if="obj.setFooterCalculation == true">
                        <div>
                          {{
                            calculateFooter(
                              tableData
                                .reduce(
                                  (accum, item) => accum + parseFloat(item[obj.key]),
                                  0
                                )
                                .toFixed(2)
                            )
                          }}
                        </div>
                      </template>
                    </b-td>
                  </b-tr>
                </b-tbody>
              </b-table-simple>

              <!-- pagination -->
              <div class="row" style="margin-top: -25px">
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
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, defineProps, defineEmits } from "vue";

const props = defineProps({
  pagination: {
    type: Object,
    default: () => ({}),
  },

  green: {
    type: String,
    default: "#006838",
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

  selFilterButton: {
    type: Boolean,
    default: false,
  },
});

const pageOptions = ref([10, 20, 30, 40, 50, 100]);
const sortByLabel = ref(null);
const sortByType = ref(null);

// created(() => {
//   sortByLabel = props.sortBy ? JSON.stringify($t(props.sortBy)) : "";
// });

const sortByOptions = computed(() => {
  return props.tableHeader.filter((arr) => arr.sortable == true);
});

watch(
  () => props.sortBy,
  (newVal) => {
    sortByLabel.value = newVal ? JSON.stringify($t(newVal)) : "";
  }
);

watch(
  () => props.setButtonAction,
  (val) => {
    if (val) {
      props.tableHeader.unshift({
        label: "Action",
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

watch(
  () => props.setFooterCalculation,
  (val) => {
    if (val) {
      props.tableHeader.findIndex((obj) => {
        props.tableData.findIndex((item) => {
          obj.key == item.key;
        });
      });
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

const clickSortByOption = (key, label) => {
  sortByLabel = label;
  emit("update:sortBy", key);
  emit("sortChange");
};

const clickChangeSortType = (type) => {
  this.$emit("update:sortType", type);
  this.$emit("sortChange");
};

const resetFilterSort = () => {
  this.sortByLabel = "";
  this.$emit("update:sortBy", null);
  this.$emit("update:sortType", "desc");
  this.$emit("sortChange");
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
