/**
 * 应用入口文件 - main.jsx
 *
 * 功能：
 * - React 应用初始化
 * - 导入全局样式
 * - 挂载根组件
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
