/**
 * 通用卡片组件 - SectionCard
 *
 * 功能：
 * - 展示模块入口卡片
 * - 悬浮时柔和放大效果
 * - 支持自定义图标、标题、描述
 *
 * Props:
 * @param {string} title - 卡片标题
 * @param {string} description - 卡片描述
 * @param {string} icon - 图标（emoji 或 SVG）
 * @param {string} href - 跳转链接
 * @param {number} delay - 动画延迟（用于错峰展示）
 *
 * 使用示例：
 * <SectionCard
 *   title="词海观道"
 *   description="探索道家经典词汇的深层含义"
 *   icon="📖"
 *   href="#word-sea"
 *   delay={0.2}
 * />
 */

import React from 'react';
import { motion } from 'framer-motion';

const SectionCard = ({
  title = '模块标题',
  description = '模块描述',
  icon = '✨',
  href = '#',
  delay = 0
}) => {
  return (
    <motion.a
      href={href}
      className="block dao-card p-6 group cursor-pointer overflow-hidden relative"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{
        scale: 1.05,
        y: -10,
      }}
      whileTap={{ scale: 0.98 }}
    >
      {/* 背景装饰渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-qinglv/5 to-jinsha/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* 内容区域 */}
      <div className="relative z-10">
        {/* 图标 */}
        <motion.div
          className="text-5xl mb-4"
          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
          transition={{ duration: 0.5 }}
        >
          {icon}
        </motion.div>

        {/* 标题 */}
        <h3 className="text-xl font-bold text-xuanqing mb-2 tracking-wider group-hover:text-qinglv transition-colors duration-300">
          {title}
        </h3>

        {/* 描述 */}
        <p className="text-sm text-xuanqing/70 leading-relaxed">
          {description}
        </p>

        {/* 悬浮时的装饰线 */}
        <motion.div
          className="mt-4 h-0.5 bg-gradient-to-r from-qinglv to-jinsha"
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.4 }}
        />
      </div>

      {/* 右上角装饰 - 水滴形状 */}
      <div className="absolute -top-4 -right-4 w-24 h-24 bg-qinglv/10 rounded-full blur-2xl group-hover:bg-qinglv/20 transition-colors duration-500" />

      {/* 左下角装饰 */}
      <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-jinsha/10 rounded-full blur-2xl group-hover:bg-jinsha/20 transition-colors duration-500" />
    </motion.a>
  );
};

export default SectionCard;
