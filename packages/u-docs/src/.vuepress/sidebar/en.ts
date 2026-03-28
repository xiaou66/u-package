import { sidebar } from "vuepress-theme-hope";

export const enSidebar = sidebar({
  "/packages/u-styles/": [
    {
      text: "Overview",
      icon: "book",
      link: "/packages/u-styles/",
    },
    {
      text: "Usage",
      icon: "code",
      link: "/packages/u-styles/usage/",
    },
    {
      text: "CSS Variables",
      icon: "hashtag",
      link: "/packages/u-styles/css-variables/",
    },
    {
      text: "Architecture",
      icon: "diagram-project",
      link: "/packages/u-styles/architecture/",
    },
    {
      text: "Maintenance",
      icon: "gears",
      link: "/packages/u-styles/maintenance/",
    },
    {
      text: "Legacy Mapping",
      icon: "shuffle",
      link: "/packages/u-styles/legacy-theme-variable-mapping/",
    },
    {
      text: "Regex Checklist",
      icon: "list-check",
      link: "/packages/u-styles/legacy-theme-regex-replace-checklist/",
    },
  ],
  "/packages/u-element-plus/": [
    {
      text: "Overview",
      icon: "book",
      link: "/packages/u-element-plus/",
    },
    {
      text: "Usage",
      icon: "code",
      link: "/packages/u-element-plus/usage/",
    },
    {
      text: "Demo",
      icon: "play",
      link: "/packages/u-element-plus/demo/",
    },
  ],
});
