# u-styles

## 目标
- `u-styles` 是工作区统一样式变量库，输出统一的 `--u-*` 变量给所有项目复用。
- Arco 变量已整合进 `u-styles` 内部数据，不再要求构建时依赖 `arco-design-vue` 源码目录。
- `theme-light.less` / `theme-dark.less` 作为历史兼容参考，当前以 `u-styles` 的生成产物为准。

## Arco 对齐规则
- 统一前缀：最终输出仅使用 `--u-*`。
- `arcoblue-*` 对齐为 `--u-blue-*`。
- Arco 原本 `blue-*` 另名为 `--u-skyblue-*`。
- 其他 Arco 通用变量按原名语义迁移：`xxx-* -> --u-xxx-*`。
- Arco 原名仅做兼容语义说明，不作为最终输出变量名前缀。

## Legacy Migration Guides
- [Legacy Theme Variable Mapping](/packages/u-styles/legacy-theme-variable-mapping/)
- [Legacy Theme Regex Replace Checklist](/packages/u-styles/legacy-theme-regex-replace-checklist/)
- Use these pages when you are converting old theme variables or planning a batch replacement.

## 变量定义示例（theme-light.less 风格）
```less
:root {
  /* red */
  --u-red-1: 255, 236, 232;
  --u-red-2: 253, 205, 197;
  --u-red-3: 251, 172, 163;
  --u-red-4: 249, 137, 129;
  --u-red-5: 247, 101, 96;
  --u-red-6: 245, 63, 63;
  --u-red-7: 203, 39, 45;
  --u-red-8: 161, 21, 30;
  --u-red-9: 119, 8, 19;
  --u-red-10: 77, 0, 10;

  /* gray */
  --u-gray-1: 247, 248, 250;
  --u-gray-2: 242, 243, 245;
  --u-gray-3: 229, 230, 235;
  --u-gray-4: 201, 205, 212;
  --u-gray-5: 169, 174, 184;
  --u-gray-6: 134, 144, 156;
  --u-gray-7: 107, 119, 133;
  --u-gray-8: 78, 89, 105;
  --u-gray-9: 39, 46, 59;
  --u-gray-10: 29, 33, 41;

  /* arco arcoblue-* */
  --u-blue-1: 232, 243, 255;
  --u-blue-2: 190, 218, 255;
  --u-blue-3: 148, 191, 255;
  --u-blue-4: 106, 161, 255;
  --u-blue-5: 64, 128, 255;
  --u-blue-6: 22, 93, 255;
  --u-blue-7: 14, 66, 210;
  --u-blue-8: 7, 44, 166;
  --u-blue-9: 3, 26, 121;
  --u-blue-10: 0, 13, 77;

  /* arco blue-* -> skyblue-* */
  --u-skyblue-1: 0, 26, 77;
  --u-skyblue-2: 5, 47, 120;
  --u-skyblue-3: 19, 76, 163;
  --u-skyblue-4: 41, 113, 207;
  --u-skyblue-5: 70, 153, 250;
  --u-skyblue-6: 90, 170, 251;
  --u-skyblue-7: 125, 193, 252;
  --u-skyblue-8: 161, 213, 253;
  --u-skyblue-9: 198, 232, 254;
  --u-skyblue-10: 234, 248, 255;

  /* semantic / business */
  --u-bg-color: #F4F4F4;
  --u-bg-color-2: #FAFBFB;
  --u-bg-color-3: #ffffff;
  --u-bg-color-3-hover: rgb(var(--u-gray-3), 0.5);
  --u-bg-color-3-active: rgb(var(--u-gray-3), 0.8);
  --u-color-neutral-1: rgb(var(--u-gray-1));
  --u-color-neutral-2: rgb(var(--u-gray-2));
  --u-color-neutral-3: rgb(var(--u-gray-3));
  --u-color-fill-1: var(--u-color-neutral-1);
  --u-color-fill-2: var(--u-color-neutral-2);
  --u-color-bg-1: #fff;
  --u-color-bg-2: #fff;
  --u-color-bg-3: #fff;
  --u-color-bg-4: #fff;
  --u-color-bg-5: #fff;
  --u-color-bg-popup: var(--u-color-bg-5);
  --u-shadow-sm: rgba(0, 0, 0, 0.1) 0px 1px 2px 0px;
  --u-radius-small: 4px;
  --u-radius-default: 6px;
  --u-radius-medium: 8px;
  --u-radius-large: 10px;
  --u-radius-circle: 50%;
  --u-text-color-primary: rgba(0, 0, 0, 0.9);
  --u-text-color-secondary: rgba(0, 0, 0, 0.6);
  --u-text-color-placeholder: rgba(0, 0, 0, 0.4);
  --u-text-color-disabled: rgba(0, 0, 0, 0.26);
  --u-text-color-brand: rgb(var(--u-blue-5));
  --u-text-color-link: #003cab;
  --u-text-color-danger: rgb(var(--u-red-6));
}

html[theme-mode="dark"],
html.dark {
  --u-bg-color: #303133;
  --u-bg-color-2: #2E2E30;
  --u-bg-color-3: #2a2a2b;
  --u-bg-color-3-hover: rgb(var(--u-gray-3), 0.65);
  --u-text-color-link: rgb(var(--u-blue-5));
}
```

## 全量变量位置（以代码为准）
- 全量 token 数据：`u-package/packages/u-styles/src/generated/source-tokens.ts`
- 主题导出：`u-package/packages/u-styles/src/themes/light.ts`、`u-package/packages/u-styles/src/themes/dark.ts`
- 最终样式产物：`u-package/packages/u-styles/dist/theme.css`、`u-package/packages/u-styles/dist/theme.less`
- 运行时入口：`@xiaou66/u-styles`、`@xiaou66/u-styles/tokens`、`@xiaou66/u-styles/runtime`

## 来源说明
- Arco 上游工程参考：`u-package/other/arco-design-vue-main/`（含 `package.json`）。
- 当前 `u-styles` 文档与产物以仓库内整合后的 `u-*` 变量为唯一输出标准。
