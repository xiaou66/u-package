import { navbar } from "vuepress-theme-hope";

export const zhNavbar = navbar([
  "/zh/",
  {
    text: "包文档",
    icon: "box-archive",
    children: [
      {
        text: "u-styles",
        icon: "palette",
        link: "/zh/packages/u-styles/",
      },
      {
        text: "u-element-plus",
        icon: "grid-2",
        link: "/zh/packages/u-element-plus/",
      },
    ],
  },
]);
