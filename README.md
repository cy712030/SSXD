# 🌊 三水玄道（SanShui XuanDao）

> 以清净之心，入玄妙之道

一个基于 React + Tailwind CSS + Framer Motion 构建的道家文化知识普及与生活修行指南平台。

---

## ✨ 项目理念

- **核心理念：** 清净无为 · 道法自然 · 水善利万物而不争
- **主题方向：** 道家文化知识普及与生活修行指南
- **视觉气质：** 水墨、青绿、云雾、太极、山水、柔和东方极简风格

---

## 🎨 设计特色

### 主题配色
- **青绿** `#4AAE9B` - 主色调，象征生机与和谐
- **玄青** `#1B2B2E` - 深邃与智慧
- **云白** `#F5F5F0` - 纯净与宁静
- **金砂** `#C6A664` - 高雅与尊贵

### 动效设计
- 太极图缓慢旋转动画
- 云雾飘动背景效果
- 水波涟漪装饰动画
- 卡片悬浮放大交互
- 页面元素淡入淡出

---

## 🏗️ 项目结构

```
SSXD/
├── public/              # 静态资源
├── src/
│   ├── components/      # 组件目录
│   │   ├── BackgroundEffect.jsx   # 背景动效组件
│   │   ├── Navbar.jsx             # 导航栏组件
│   │   ├── Footer.jsx             # 页脚组件
│   │   ├── SectionCard.jsx        # 通用卡片组件
│   │   └── HomePage.jsx           # 首页组件
│   ├── App.jsx          # 主应用组件
│   ├── main.jsx         # 应用入口
│   └── index.css        # 全局样式
├── index.html           # HTML 模板
├── package.json         # 项目配置
├── vite.config.js       # Vite 配置
├── tailwind.config.js   # Tailwind 配置
└── postcss.config.js    # PostCSS 配置
```

---

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

访问 `http://localhost:3000` 查看项目。

### 3. 构建生产版本

```bash
npm run build
```

### 4. 预览生产版本

```bash
npm run preview
```

---

## 📦 技术栈

- **框架：** React 18
- **构建工具：** Vite
- **样式方案：** Tailwind CSS
- **动画库：** Framer Motion
- **字体：** Noto Serif SC（思源宋体）

---

## 🎯 核心功能模块

### 1. 词海观道 📖
- **描述：** 探索道家经典词汇的深层含义
- **扩展点：** 可构建词汇数据库、搜索功能、词条详情页

### 2. 道门初启 🚪
- **描述：** 道家入门指南，踏上修行之路
- **扩展点：** 入门课程、修行步骤、经典导读

### 3. 玄道日用 ☯️
- **描述：** 将道家智慧融入日常生活
- **扩展点：** 日常修行指南、生活实践案例

### 4. 道中一言 💬
- **描述：** 每日箴言，启迪心灵智慧
- **扩展点：** 每日更新、名言收藏、分享功能

### 5. 清静之境 🧘
- **描述：** 冥想静心，回归内在宁静
- **扩展点：** 冥想引导、音频播放、计时器

### 6. 三水之志 🌊
- **描述：** 了解我们的愿景与使命
- **扩展点：** 项目介绍、团队信息、联系方式

---

## 🔧 扩展指南

### 添加新页面组件

1. 在 `src/components/` 创建新组件文件，例如 `WordSea.jsx`：

```jsx
import React from 'react';
import { motion } from 'framer-motion';

const WordSea = () => {
  return (
    <section id="word-sea" className="min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-xuanqing text-center mb-12">
          词海观道
        </h1>
        {/* 页面内容 */}
      </div>
    </section>
  );
};

export default WordSea;
```

2. 在 `App.jsx` 中导入并使用：

```jsx
import WordSea from './components/WordSea';

// 在 <main> 标签内添加
<WordSea />
```

### 集成路由系统

1. 安装 React Router：

```bash
npm install react-router-dom
```

2. 修改 `App.jsx`：

```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <BackgroundEffect />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/word-sea" element={<WordSea />} />
        {/* 其他路由 */}
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
```

### 自定义 Tailwind 工具类

在 `tailwind.config.js` 中扩展配置：

```js
theme: {
  extend: {
    colors: {
      // 添加新颜色
      '新色名': '#十六进制色值',
    },
    animation: {
      // 添加新动画
      '新动画名': '关键帧名 时长 缓动 循环',
    },
  },
}
```

---

## 📝 组件说明

### BackgroundEffect.jsx
- **功能：** 渲染背景动效
- **包含：** 云雾飘动、水波涟漪、渐变背景
- **可配置：** 动画速度、颜色、层数

### Navbar.jsx
- **功能：** 响应式导航栏
- **特性：** 移动端折叠菜单、悬浮效果、Logo 展示
- **扩展：** 可添加搜索框、用户菜单、主题切换

### SectionCard.jsx
- **Props：**
  - `title` - 卡片标题
  - `description` - 卡片描述
  - `icon` - 图标（emoji 或 SVG）
  - `href` - 跳转链接
  - `delay` - 动画延迟
- **特性：** 悬浮放大、渐变背景、装饰元素

### HomePage.jsx
- **功能：** 首页主体内容
- **包含：** 太极图、欢迎语、模块卡片
- **响应式：** 适配移动端、平板、桌面端

### Footer.jsx
- **功能：** 页脚信息展示
- **包含：** 版权信息、项目理念、装饰动画
- **扩展：** 可添加友情链接、备案信息

---

## 🎭 动画效果

### 使用 Framer Motion

```jsx
import { motion } from 'framer-motion';

<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
>
  内容
</motion.div>
```

### 预设动画类

- `animate-float` - 浮动效果
- `animate-spin-slow` - 慢速旋转
- `animate-fade-in` - 淡入效果
- `animate-breathe` - 呼吸效果
- `animate-ripple` - 水波纹效果

---

## 🌈 样式规范

### 使用 Tailwind 主题色

```jsx
<div className="bg-qinglv text-yunbai">
  青绿背景 + 云白文字
</div>
```

### 使用预设类

```jsx
<div className="dao-card">
  道家风格卡片
</div>

<h1 className="dao-title">
  道家风格标题
</h1>

<button className="dao-button">
  道家风格按钮
</button>
```

---

## 🔮 未来规划

- [ ] 添加用户系统（登录、注册、个人中心）
- [ ] 构建词汇数据库与搜索功能
- [ ] 开发每日箴言推送系统
- [ ] 集成冥想音频与计时器
- [ ] 支持多语言（中文、英文）
- [ ] 添加暗色主题切换
- [ ] 构建管理后台（内容管理）
- [ ] 移动端 App 开发（React Native）
- [ ] 社区功能（讨论区、分享）
- [ ] 数据可视化（修行记录、统计）

---

## 📄 开源协议

MIT License

---

## 🙏 致谢

感谢所有为道家文化传播做出贡献的人们。

---

## 📮 联系方式

- **项目地址：** [GitHub Repository](#)
- **问题反馈：** [Issues](#)
- **贡献指南：** [Contributing](#)

---

> **三水玄道** · 道法自然
> 以数字之形，承载道家之心

---
