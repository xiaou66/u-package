import { defineClientConfig } from "vuepress/client";

import CssVariableTable from "./components/CssVariableTable.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.component("CssVariableTable", CssVariableTable);
  },
});
