/**
 * 首页组件 - HomePage
 *
 * 功能：
 * - 欢迎标语展示
 * - 太极图动画（旋转效果）
 * - 6 个模块入口卡片
 * - 响应式布局
 *
 * 模块入口：
 * 1. 词海观道 - 道家词汇知识库
 * 2. 道门初启 - 道家入门指南
 * 3. 玄道日用 - 生活修行实践
 * 4. 道中一言 - 每日道家智慧
 * 5. 清静之境 - 冥想与静心
 * 6. 三水之志 - 项目愿景与介绍
 *
 * 扩展点：
 * - 每个模块可对应独立页面组件
 * - 可添加用户个性化推荐
 * - 可添加最新内容展示
 */

import React from 'react';
import { motion } from 'framer-motion';
import SectionCard from './SectionCard';

const HomePage = () => {
  // 模块配置
  const sections = [
    {
      title: '词海观道',
      description: '探索道家经典词汇，领悟玄妙哲理',
      icon: '📖',
      href: '#word-sea',
    },
    {
      title: '道门初启',
      description: '道家入门指南，踏上修行之路',
      icon: '🚪',
      href: '#dao-intro',
    },
    {
      title: '玄道日用',
      description: '将道家智慧融入日常生活',
      icon: '☯️',
      href: '#daily-dao',
    },
    {
      title: '道中一言',
      description: '每日箴言，启迪心灵智慧',
      icon: '💬',
      href: '#dao-quote',
    },
    {
      title: '清静之境',
      description: '冥想静心，回归内在宁静',
      icon: '🧘',
      href: '#meditation',
    },
    {
      title: '三水之志',
      description: '了解我们的愿景与使命',
      icon: '🌊',
      href: '#about',
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* 英雄区域 - Hero Section */}
        <section className="text-center mb-20">
          {/* 欢迎语 */}
          <motion.p
            className="text-qinglv/80 text-sm md:text-base mb-8 tracking-widest"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            以清净之心，入玄妙之道 —— 欢迎来到三水玄道
          </motion.p>

          {/* 太极图 */}
          <motion.div
            className="relative w-48 h-48 md:w-64 md:h-64 mx-auto mb-12"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            {/* 旋转的太极图 */}
            <motion.div
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: 'linear',
              }}
            >
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full taiji-svg"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* 外圆 */}
                <circle cx="100" cy="100" r="90" fill="#4AAE9B" />

                {/* 阴阳分界 */}
                <path
                  d="M 100 10 A 90 90 0 0 1 100 190 A 45 45 0 0 1 100 100 A 45 45 0 0 0 100 10"
                  fill="#1B2B2E"
                />

                {/* 上方小圆（白色） */}
                <circle cx="100" cy="55" r="15" fill="#4AAE9B" />

                {/* 下方小圆（黑色） */}
                <circle cx="100" cy="145" r="15" fill="#1B2B2E" />
              </svg>
            </motion.div>

            {/* 呼吸光环 */}
            <motion.div
              className="absolute inset-0 rounded-full border-2 border-qinglv/30"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0, 0.5],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>

          {/* 主标题 */}
          <motion.h1
            className="text-4xl md:text-6xl font-bold text-xuanqing mb-4 tracking-widest dao-title"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            三水玄道
          </motion.h1>

          {/* 副标题 */}
          <motion.p
            className="text-lg md:text-xl text-xuanqing/70 tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            以清净之心，入玄妙之道
          </motion.p>
        </section>

        {/* 模块卡片区域 */}
        <section>
          <motion.h2
            className="text-2xl md:text-3xl font-bold text-center text-xuanqing mb-12 tracking-wider"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            探索道门
          </motion.h2>

          {/* 卡片网格 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {sections.map((section, index) => (
              <SectionCard
                key={section.title}
                title={section.title}
                description={section.description}
                icon={section.icon}
                href={section.href}
                delay={index * 0.1}
              />
            ))}
          </div>
        </section>

        {/* 底部引言 */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <p className="text-qinglv/70 italic text-sm md:text-base tracking-wide">
            「道生一，一生二，二生三，三生万物」
          </p>
          <p className="text-xuanqing/60 text-xs md:text-sm mt-2">
            —— 《道德经》
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default HomePage;
