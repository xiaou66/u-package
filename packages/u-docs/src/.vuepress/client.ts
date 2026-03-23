import { defineClientConfig } from "vuepress/client";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";

import CssVariableTable from "./components/CssVariableTable.vue";
import UElementCollapseDemo from "./components/UElementCollapseDemo.vue";
import UElementDrawerDemo from "./components/UElementDrawerDemo.vue";
import UElementDropdownDemo from "./components/UElementDropdownDemo.vue";
import UElementInputDemo from "./components/UElementInputDemo.vue";
import UElementMessageBoxDemo from "./components/UElementMessageBoxDemo.vue";
import UElementMessageDemo from "./components/UElementMessageDemo.vue";
import UElementPopoverDemo from "./components/UElementPopoverDemo.vue";
import UElementRadioGroupDemo from "./components/UElementRadioGroupDemo.vue";
import UElementSelectDemo from "./components/UElementSelectDemo.vue";
import UElementTabsDemo from "./components/UElementTabsDemo.vue";

export default defineClientConfig({
  enhance({ app }) {
    app.use(ElementPlus);
    app.component("CssVariableTable", CssVariableTable);
    app.component("UElementCollapseDemo", UElementCollapseDemo);
    app.component("UElementDrawerDemo", UElementDrawerDemo);
    app.component("UElementDropdownDemo", UElementDropdownDemo);
    app.component("UElementInputDemo", UElementInputDemo);
    app.component("UElementMessageBoxDemo", UElementMessageBoxDemo);
    app.component("UElementMessageDemo", UElementMessageDemo);
    app.component("UElementPopoverDemo", UElementPopoverDemo);
    app.component("UElementRadioGroupDemo", UElementRadioGroupDemo);
    app.component("UElementSelectDemo", UElementSelectDemo);
    app.component("UElementTabsDemo", UElementTabsDemo);
  },
});
