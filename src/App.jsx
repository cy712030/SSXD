/**
 * 主应用组件 - App.jsx
 *
 * 功能：
 * - 组合所有主要组件
 * - 管理页面布局
 * - 提供全局状态（未来可集成 Context API 或 Redux）
 *
 * 组件层级：
 * - BackgroundEffect（背景动效）
 * - Navbar（导航栏）
 * - HomePage（首页内容）
 * - Footer（页脚）
 *
 * 扩展点：
 * - 添加路由系统（React Router）
 * - 添加全局状态管理
 * - 添加主题切换功能
 * - 添加多语言支持
 */

import React from 'react';
import MountainWaterBackground from './components/MountainWaterBackground';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import WordSea from './components/WordSea';
import DaoIntro from './components/DaoIntro';
import DailyDao from './components/DailyDao';
import DaoQuote from './components/DaoQuote';
import Meditation from './components/Meditation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen">
      {/* 淡山水背景层 */}
      <MountainWaterBackground />

      {/* 导航栏 */}
      <Navbar />

      {/* 主内容区域 */}
      <main className="relative z-10">
        {/* 首页 */}
        <HomePage />

        {/* 词海观道 - 道教词汇知识库 */}
        <WordSea />

        {/* 道门初启 - 道教入门指南 */}
        <DaoIntro />

        {/* 玄道日用 - 日常修行实践 */}
        <DailyDao />

        {/* 道中一言 - 每日道家智慧 */}
        <DaoQuote />

        {/* 清静之境 - 冥想与静心 */}
        <Meditation />

        {/*
          未来扩展区域：
          - <About /> 三水之志 - 项目愿景与介绍
          - 可添加用户中心、社区讨论等功能
        */}
      </main>

      {/* 页脚 */}
      <Footer />
    </div>
  );
}

export default App;
