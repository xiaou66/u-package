import { sidebar } from "vuepress-theme-hope";

export const zhSidebar = sidebar({
  "/zh/packages/u-styles/": [
    {
      text: "概览",
      icon: "book",
      link: "/zh/packages/u-styles/",
    },
    {
      text: "使用说明",
      icon: "code",
      link: "/zh/packages/u-styles/usage/",
    },
    {
      text: "CSS 变量",
      icon: "hashtag",
      link: "/zh/packages/u-styles/css-variables/",
    },
    {
      text: "架构设计",
      icon: "diagram-project",
      link: "/zh/packages/u-styles/architecture/",
    },
    {
      text: "维护更新",
      icon: "gears",
      link: "/zh/packages/u-styles/maintenance/",
    },
  ],
});
