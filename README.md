# 我的世界模组列表 (MC ModList)

一个基于 React + TypeScript + Vite 构建的我的世界模组管理系统，提供模组浏览、分类管理、用户登录注册等功能。

## 功能特点

- 📱 **响应式设计**：适配各种设备屏幕
- 🔍 **模组浏览**：查看模组列表和详细信息
- 📂 **分类管理**：按分类浏览模组
- 🔐 **用户系统**：登录注册功能
- 👑 **管理员后台**：管理模组和分类
- 🎨 **现代UI**：使用 TailwindCSS 构建美观界面
- 🚀 **快速加载**：组件懒加载和图片优化

## 技术栈

- **前端框架**：React 19.2.0
- **类型系统**：TypeScript 5.9.3
- **构建工具**：Vite 7.3.1
- **状态管理**：Redux Toolkit
- **路由管理**：React Router DOM 7.13.1
- **样式方案**：TailwindCSS 3.4.19
- **HTTP请求**：Axios
- **图标库**：React Icons

## 预览图

<details>
<summary>点击查看截图</summary>

![alt text](public/images/preview_1.png)
![alt text](public/images/preview_2.png)
![alt text](public/images/preview_3.png)
![alt text](public/images/preview_4.png)

</details>

## 项目结构

```
mc-modlist/
├── src/
│   ├── components/          # 通用组件
│   │   ├── LazyImage.tsx    # 懒加载图片组件
│   │   ├── LoginForm.tsx    # 登录表单
│   │   ├── ModCard.tsx      # 模组卡片
│   │   ├── ModList.tsx      # 模组列表
│   │   ├── Navbar.tsx       # 导航栏
│   │   └── RegisterForm.tsx # 注册表单
│   ├── pages/               # 页面组件
│   │   ├── admin/           # 管理员页面
│   │   ├── AboutPage.tsx    # 关于页面
│   │   ├── CategoryPage.tsx # 分类页面
│   │   ├── HomePage.tsx     # 首页
│   │   ├── LoginPage.tsx    # 登录页面
│   │   ├── ModDetailPage.tsx # 模组详情
│   │   ├── ProfilePage.tsx  # 用户资料
│   │   └── RegisterPage.tsx # 注册页面
│   ├── services/            # 服务
│   │   └── mockData.ts      # 模拟数据
│   ├── store/               # Redux 状态管理
│   │   ├── modSlice.ts      # 模组状态
│   │   ├── store.ts         # 存储配置
│   │   └── userSlice.ts     # 用户状态
│   ├── types/               # 类型定义
│   │   ├── mod.ts           # 模组类型
│   │   └── user.ts          # 用户类型
│   ├── App.tsx              # 应用入口
│   └── main.tsx             # 主文件
├── index.html               # HTML 模板
├── package.json             # 项目配置
└── tsconfig.json            # TypeScript 配置
```

## 安装与运行

### 前提条件

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 开发模式

```bash
npm run dev
# 或
yarn dev
```

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

构建产物将生成在 `dist` 目录中

### 预览生产版本

```bash
npm run preview
# 或
yarn preview
```

## 项目功能说明

### 核心功能

1. **首页**：展示热门模组和最新模组
2. **模组详情**：查看模组的详细信息、截图和下载链接
3. **分类浏览**：按分类查看模组
4. **用户系统**：登录注册功能
5. **管理员后台**：
   - 模组管理（添加、编辑、删除）
   - 分类管理（添加、编辑、删除）

### 技术实现

- **状态管理**：使用 Redux Toolkit 管理全局状态
- **路由**：使用 React Router DOM 实现页面导航
- **样式**：使用 TailwindCSS 实现响应式设计
- **数据模拟**：使用 mockData.ts 模拟后端数据
- **图片优化**：使用 LazyImage 组件实现图片懒加载

## 未来计划

- [ ] 接入真实后端API
- [ ] 添加模组搜索功能
- [ ] 实现模组评论系统
- [ ] 添加模组评分功能
- [ ] 实现用户收藏模组功能
- [ ] 优化性能和用户体验

## 贡献指南

欢迎提交 Issue 和 Pull Request 来帮助改进这个项目！

## 许可证

MIT License

## 联系方式

如果有任何问题或建议，欢迎联系项目维护者。