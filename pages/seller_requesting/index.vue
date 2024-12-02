<template>
    <admin-form
        :title="$t('seller_requesting')"
        iconName="bi:diagram-3-fill"
        :tableHeader="headers"
        :tableData="items"
        :enableSort="true"
        :sort-by.sync="sortBy"
        :sort-type.sync="sortType"
        @sortChange="get()"
        :setButtonAction="true"
        :refreshButton="true"
        :setFilterCollapse="true"
        @refreshPage="resetAll"
        :setSearchBox="true"
        @filterSearch="searchFilter"
        :filter="filter"
        :setFilterButton="true"
        :pagination="pagination"
        @showRowsByPage="showRowsByPage"
        @clickPagination="get()"
        @getDataByFilter="get()"
    >
        <template #cell(gender)="row">
            <div class="text-red font-bold">{{ row.item.gender }}</div>
        </template>

        <template #cell(seller_name)="row">
            <div class="text-red font-bold">{{ row.item.seller_name }}</div>
        </template>

        <template #cell(action)="row">
            <action-button
                :deleteAction="true"
                @deleteItem="onDeleteItem(row.item)"
            ></action-button>
        </template>
    </admin-form>
</template>

<script setup>
    import { ref, reactive, computed, watch } from "vue";
    import { useDateTime } from "@/composables/useDateTime";
    import { useI18n } from "vue-i18n";

    const { typingTimer, doneTypingInterval } = useDateTime();
    const { t } = useI18n();

    const sortType = ref("desc");
    const sortBy = ref(null);
    const items = ref([]);
    const modalType = 0;

    const pagination = ref({
        current_page: 1,
        per_page: 10,
        total_rows: 0,
        from: 0,
        to: 0,
    });

    const filter = ref({
        search: null,
        status_id: null,
        location_id: null,
        approved_by: null,
        start_date: null,
        end_date: null,
    });

    const headers = reactive([
        {
            key: "image",
            label: t("image"),
            sortable: false,
            class: "center",
        },
        {
            key: "seller_name",
            label: t("seller_name"),
            sortable: true,
            class: "left",
        },
        {
            key: "store_name",
            label: t("store_name"),
            sortable: true,
            class: "left",
        },
        {
            key: "gender",
            label: t("gender"),
            sortable: true,
            class: "center",
        },
        {
            key: "dob",
            label: t("date_of_birth"),
            sortable: true,
            class: "center",
        },
        {
            key: "phone_number",
            label: t("phone_number"),
            sortable: true,
            class: "left",
        },

        {
            key: "status_id",
            label: t("status"),
            sortable: true,
            class: "center",
        },
        {
            key: "approved_by",
            label: t("approved_by"),
            sortable: true,
            class: "left",
        },
        {
            key: "updated_by",
            label: t("updated_by"),
            sortable: true,
            class: "center",
        },
        {
            key: "active",
            label: t("action"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
        {
            key: "created_at",
            label: t("date_time_requested"),
            sortable: true,
            class: "center",
        },
    ]);

    onMounted(() => {
        get();
    });

    const get = () => {
        items.value = [
            // Mock data for demonstration purposes
            {
                image: "/images/user.jpg",
                seller_name: "John Doe",
                store_name: "John's Store",
                gender: "Male",
                dob: "1990-01-01",
                phone_number: "0123456789",
                status_id: 1,
                approved_by: "Admin",
                updated_by: "John Doe",
                active: "Active",
                created_at: "2022-01-01 10:00:00",
            },
            {
                image: "/images/user.jpg",
                seller_name: "John Doe",
                store_name: "John's Store",
                gender: "FeMale",
                dob: "1990-01-01",
                phone_number: "0123456789",
                status_id: 1,
                approved_by: "Admin",
                updated_by: "John Doe",
                active: "Active",
                created_at: "2022-01-01 12:00:00",
            },
            // Add more mock data here...
        ];
    };

    const showRowsByPage = (pages) => {
        pagination.value.per_page = pages;
        get();
    };

    const searchFilter = (query) => {
        clearTimeout(typingTimer);
        if (query !== null) {
            typingTimer = setTimeout(() => {
                filter.value.search = query.trim();
                get();
            }, doneTypingInterval);
        }
    };

    const resetAll = () => {
        get();
    };

    const onDeleteItem = (item) => {};
</script>
