<template>
  <div v-show="isVisible">
    <div
      class="d-flex flex-column sidebar showSidebar overflow-y-scroll overflow-x-hidden"
    >
      <div class="container">
        <div class="mt-2" align="center">
          <img class="w-48 h-48" src="/static/sidebarLogo.jpg" alt="" />
        </div>

        <div class="flex flex-col mt-2 gap-3 link">
          <div v-for="(path, index) in links" :key="index">
            <nuxt-link :to="path.to">
              <div class="flex ps-4 pb-2 gap-4">
                <div class="text-white">
                  <Icon :name="`${path.icon}`"></Icon>
                </div>
                <div class="text-white font-bold">
                  <div>{{ $t(path.name) }}</div>
                </div>
              </div>
            </nuxt-link>
          </div>

          <!-- product management -->

          <div @click="toggleIcon1">
            <div class="flex ps-4 pb-2 gap-4 cursor-pointer">
              <div class="text-white">
                <Icon name="bi:stack"></Icon>
              </div>

              <div class="text-white font-bold flex align-baseline">
                <div>{{ $t("product_management") }}</div>
                <div class="px-2 mt-[-5px]">
                  <Icon v-if="!isCollapsed1" name="ic:baseline-arrow-right"></Icon>
                  <Icon v-else name="ic:baseline-arrow-left"></Icon>
                </div>
              </div>
            </div>
          </div>

          <!-- <div @click="toggleIcon1" style="border: 0" data-bs-toggle="collapse" href="#collapse-product" role="button" aria-expanded="false" aria-controls="collapse-product">
            <div class="d-flex ps-4 pb-2 gap-4" style="cursor: pointer">
              <div class="mt-3 text-white">
                <i class="bi bi-stack" :style="{ fontSize: '1.5em' }"></i>
              </div>
              <div class="pt-3 text-white font-weight-bold">
                {{ $t("product_management") }}
                <i
                  v-if="!isCollapsed1"
                  class="angle-right px-3 bi bi-caret-right-fill"
                ></i>
                <i
                  v-else
                  class="angle-down px-3 bi bi-caret-down-fill"
                ></i>
              </div>
            </div>
          </div>

          <div class="collapse" id="collapse-product">
            <div class="d-flex flex-column gap-2 ps-5 pb-2" style="cursor: pointer">
              <div v-for="(path, index) in product_sub_links" :key="index">
                <nuxt-link :to="path.to">
                  <div class="d-flex pb-2 gap-4">
                    <div class="mt-3 text-white">
                      <i :class="`bi bi-${path.icon}`" :style="{ fontSize: '1.5em' }"></i>
                    </div>
                    <div class="pt-3 text-white font-weight-bold">
                      <div>{{ $t(path.name) }}</div>
                    </div>
                  </div>
                </nuxt-link>
              </div>
            </div>
          </div> -->

          <!-- setting -->
          <!-- <div @click="toggleIcon2" style="border: 0" data-bs-toggle="collapse" href="#collapse-setting" role="button" aria-expanded="false" aria-controls="collapse-setting">
            <div class="d-flex ps-4 pb-2 gap-4" style="cursor: pointer">
              <div class="mt-3 text-white">
                <i class="bi bi-gear-fill" :style="{ fontSize: '1.5em' }" animation="spin"></i>
              </div>
              <div class="pt-3 text-white font-weight-bold">
                {{ $t("setting") }}
                <i
                  v-if="!isCollapsed2"
                  class="angle-right px-3 bi bi-caret-right-fill"
                  scale="1."
                ></i>
                <i
                  v-else
                  class="angle-down px-3 bi bi-caret-down-fill"
                  scale="1."
                ></i>
              </div>
            </div>
          </div> -->

          <!-- <div class="collapse" id="collapse-setting">
            <div class="d-flex flex-column gap-2 ps-5 pb-2" style="cursor: pointer">
              <div v-for="(path, index) in sub_links" :key="index">
                <nuxt-link :to="path.to">
                  <div class="d-flex pb-2 gap-4">
                    <div class="mt-3 text-white">
                      <i :class="`bi bi-${path.icon}`" :style="{ fontSize: '1.5em' }"></i>
                    </div>
                    <div class="pt-3 text-white font-weight-bold">
                      <div>{{ $t(path.name) }}</div>
                    </div>
                  </div>
                </nuxt-link>
              </div>
            </div>
          </div> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const props = defineProps({
  isVisible: {
    type: Boolean,
    default: true,
  },
});

const isCollapsed1 = ref(false);
const isCollapsed2 = ref(false);
const links = reactive([
  {
    to: "/seller_requesting",
    name: "seller_requesting",
    icon: "material-symbols-light:action-key-outline",
  },
]);

const product_sub_links = reactive([
  {
    to: "/product_management/today_product_sale",
    name: "today_product_sale",
    icon: "bi:box",
  },
  {
    to: "/product_management/product_by_seller",
    name: "product_by_seller",
    icon: "hugeicons:house-02",
  },
  {
    to: "/product_management/category",
    name: "category",
    icon: "dashicons:chart-pie",
  },
  {
    to: "/product_management/unit_type",
    name: "unit_type",
    icon: "x-diamond",
  },
]);

const sub_links = reactive([
  {
    to: "/setting/register",
    name: "register",
    icon: "clipboard-check",
  },
  {
    to: "/setting/role",
    name: "role",
    icon: "dice-5",
  },
  {
    to: "/setting/admin_list",
    name: "admin_list",
    icon: "person-lines-fill",
  },

  {
    to: "/setting/admin_deleted",
    name: "admin_deleted",
    icon: "person-x-fill",
  },
]);

const toggleIcon1 = () => {
  isCollapsed1.value = !isCollapsed1.value;
};

const toggleIcon2 = () => {
  isCollapsed2.value = !isCollapsed2.value;
};
</script>

<style>
.sidebar-container {
  display: none;
}

@media (min-width: 992px) {
  .sidebar-container {
    display: block;
  }
}
</style>
