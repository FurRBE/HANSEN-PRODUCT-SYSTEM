# 翰森 · 小程序商城商品详情页工作台

面向微信小程序商城商品详情页的排版与导出工具：Vite + Vue3，手机竖屏 750px 版式，每一件商品一个独立页面，可一键把整页导出为组图，直接上传商城后台。

## 快速开始

```bash
npm install
npm run dev     # 启动开发预览，默认 http://localhost:5173
npm run build   # 生产构建，输出到 dist/
npm run preview # 预览生产构建
```

> 本机如遇 npm 缓存目录权限问题，可加参数：`npm install --cache .npm-cache`

## 目录结构

```
├── public/
│   ├── images/products/          商品主图（7 款，已就位）
│   └── 设备与工艺过程照片/        工艺照片 / 设备照片（待补充，见下文命名约定）
├── src/
│   ├── data/
│   │   ├── products.js            商品信息（名称、系列、规格、主图路径）
│   │   └── craft.js               工艺流程、设备耗材、工艺亮点文案
│   ├── components/
│   │   ├── product/               详情页板块组件（封面/信息/亮点/工艺/设备/页脚）
│   │   └── export/                组图导出工具
│   └── views/
│       ├── HomeView.vue           工作台主页（商品列表 + 导出工具 + 照片导入说明）
│       └── products/              7 件商品各一个独立页面
├── index.html
└── vite.config.js
```

## 修改商品信息与文案

- 商品名称、系列、卖点、规格、主图：编辑 `src/data/products.js`
- 工艺流程步骤、烘烤/热压参数、设备与耗材、工艺亮点：编辑 `src/data/craft.js`

## 补充工艺照片

照片放入 `public/设备与工艺过程照片/` 下对应文件夹，按步骤英文名命名（支持 `.jpg` / `.png`），页面会自动显示，无需改代码：

| 文件夹 | 文件名 |
| --- | --- |
| `马克杯工艺流程照片` / `水壶工艺流程照片` | `print.jpg` · `cut.jpg` · `tape.jpg` · `bake-front.jpg` · `bake-back.jpg` · `cool.jpg` |
| `杯垫工艺流程照片` | `print.jpg` · `cut.jpg` · `tape.jpg` · `press.jpg` · `cool.jpg` |
| `设备图` | `printer.jpg`（打印机）· `press.jpg`（烫画机） |

照片缺失时详情页显示占位框，版式与导出不受影响。如需使用其他文件名，可修改 `src/data/craft.js` 中对应步骤的 `photo` 字段，或修改 `CraftStepsSection.vue` 中的拼接规则。

## 页面与组图导出

- 主页：`http://localhost:5173/#/`
- 商品页：`http://localhost:5173/#/p/mug-go` 等（每件商品独立路由）

主页「组图导出」面板支持：

- 导出单件或全部 7 件，打包为一个 ZIP（每件商品一个文件夹）
- 两种模式：
  - **按板块导出**：封面、商品信息、工艺亮点、工艺流程、设备与耗材、结尾各生成一张图，上传后无缝衔接
  - **长图等距切分**：整页合并为长图后按固定高度切分（1500 / 2000 / 3000px 可选）
- JPG / PNG 格式可选

导出规格：宽 750px，2 倍清晰度输出（1500px），适合商城详情页上传。

## 技术栈

Vue 3 · Vite · Vue Router（Hash 模式）· html2canvas-pro · JSZip · FileSaver
