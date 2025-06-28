export interface AdminForm {
  item: Array<[]>;
  price: Number;
  name: String;
  invoice: Object;
}

export interface Props {
  pagination: Object;
  iconName: String;
  filter: Object;
  title: String;
  isSetprintPDF: false;
  setButtonAddItem: false;
  refreshButton: false;
  setFilterCollapse: false;
  tableHeader: Array<[]>;
  tableData: Array<[]>;
  enableSort: false;
  class: String;
  sortBy: String;
  sortType: String;
  setButtonAction: false;
  setSearchBox: false;
  setFilterButton: false;
}

export interface Emits {
  (event: "addItem"): void;
  (event: "refreshPage"): void;
  (event: "filterSearch"): void;
  (event: "clickPagination"): void;
  (event: "showRowsByPage"): void;
  (event: "getDataByFilter"): void;
  (event: "update:sortBy"): void;
  (event: "update:sortType"): void;
  (event: "sortChange"): void;
  (event: "printPDF"): void;
}
