import { defineUserConfig } from "vuepress";

import theme from "./theme.js";

export default defineUserConfig({
  base: "/",

  locales: {
    "/": {
      lang: "en-US",
      title: "u 库文档",
      description: "Documentation site for the u workspace packages.",
    },
    "/zh/": {
      lang: "zh-CN",
      title: "u 库文档",
      description: "u 工作区各包的文档站。",
    },
  },

  theme,

  // Enable it with pwa
  // shouldPrefetch: false,
});
