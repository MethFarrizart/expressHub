export interface Props {
  pagination: {
    current_page: number;
    per_page: number;
    total_rows: number;
    from: number;
    to: number;
  };
  iconName: string;
  filter:
    | object
    | {
        search: string;
      };
  title: string;
  isSetprintPDF: false;
  setButtonAddItem: false;
  refreshButton: false;
  setFilterCollapse: false;
  tableHeader: {
    key: string;
    label: string;
    sortable: true | false;
    class: string;
  }[];
  tableData: any[];
  enableSort: false;
  class: string;
  sortBy: string;
  sortType: string;
  setButtonAction: false;
  setSearchBox: false;
  setFilterButton: false;
}

export interface Emits {
  (event: "addItem"): void;
  (event: "refreshPage"): void;
  (event: "filterSearch"): void;
  (event: "clickPagination"): void;
  (event: "showRowsByPage", page: number): void;
  (event: "getDataByFilter"): void;
  (event: "update:sortBy", key: string | null): void;
  (event: "update:sortType", sort: string): void;
  (event: "sortChange"): void;
  (event: "printPDF"): void;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total_rows: number;
  from: number;
  to: number;
}
