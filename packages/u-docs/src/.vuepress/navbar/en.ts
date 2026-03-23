import { navbar } from "vuepress-theme-hope";

export const enNavbar = navbar([
  "/",
  {
    text: "Packages",
    icon: "box-archive",
    children: [
      {
        text: "u-styles",
        icon: "palette",
        link: "/packages/u-styles/",
      },
      {
        text: "u-element-plus",
        icon: "grid-2",
        link: "/packages/u-element-plus/",
      },
    ],
  },
]);
