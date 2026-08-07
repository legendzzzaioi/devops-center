# DevOps Center

内部 DevOps 与基础设施导航门户，基于 Vue3、Vite、TypeScript、TailwindCSS 和 Iconify 构建。

## 功能

- 静态 JSON 管理应用数据
- 按分类展示应用卡片
- 支持应用名称和描述的实时搜索
- 支持链接跳转和信息弹窗两种打开方式
- 使用 localStorage 保存最近访问应用
- 响应式布局，PC 优先并兼容平板

## 快速开始

```bash
npm install
npm run dev
```

默认访问：

```text
http://localhost:5173
```

## 数据配置

应用数据位于：

```text
src/config/apps.json
```

示例：

```json
[
  {
    "name": "GitLab",
    "desc": "代码仓库",
    "category": "DevOps",
    "icon": "simple-icons:gitlab",
    "type": "link",
    "url": "https://git.example.com"
  }
]
```

`type` 支持：

- `link`：新窗口打开 `url`
- `dialog`：弹窗展示 `dialog.items`
