/**
 * 道中一言页面组件 - DaoQuote
 *
 * 功能：
 * - 展示每日道教名言
 * - 可随机切换名言
 * - 展示原文、翻译、出处、阐释
 * - 优雅的卡片设计
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { daoQuotes, getDailyQuote, getRandomQuote } from '../data/daoQuotes';

const DaoQuote = () => {
  const [currentQuote, setCurrentQuote] = useState(getDailyQuote());
  const [isFlipping, setIsFlipping] = useState(false);

  // 切换到随机名言
  const handleNextQuote = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentQuote(getRandomQuote());
      setIsFlipping(false);
    }, 300);
  };

  // 切换到每日名言
  const handleDailyQuote = () => {
    if (isFlipping) return;
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentQuote(getDailyQuote());
      setIsFlipping(false);
    }, 300);
  };

  return (
    <section id="dao-quote" className="min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-xuanqing mb-4 tracking-widest">
            道中一言
          </h1>
          <p className="text-qinglv/80 text-lg">
            每日箴言 · 启迪心灵智慧
          </p>
        </motion.div>

        {/* 主卡片区域 */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQuote.id}
            className="dao-card p-8 md:p-12 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.9, rotateY: -90 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            exit={{ opacity: 0, scale: 0.9, rotateY: 90 }}
            transition={{ duration: 0.5 }}
          >
            {/* 背景装饰 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-qinglv/10 to-transparent blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-radial from-jinsha/10 to-transparent blur-3xl" />

            {/* 内容 */}
            <div className="relative z-10">
              {/* 分类标签 */}
              <div className="flex flex-wrap gap-2 mb-6">
                <span className="px-3 py-1 bg-qinglv/20 text-qinglv rounded-full text-sm">
                  {currentQuote.category}
                </span>
                {currentQuote.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-xuanqing/10 text-xuanqing/70 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* 原文 */}
              <motion.blockquote
                className="text-2xl md:text-3xl font-bold text-xuanqing mb-6 leading-relaxed text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                「{currentQuote.quote}」
              </motion.blockquote>

              {/* 分隔线 */}
              <div className="w-24 h-1 bg-gradient-to-r from-qinglv to-jinsha mx-auto mb-6" />

              {/* 译文 */}
              <motion.p
                className="text-lg text-xuanqing/80 mb-6 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                {currentQuote.translation}
              </motion.p>

              {/* 出处 */}
              <motion.p
                className="text-qinglv text-right mb-8 italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                —— {currentQuote.source}
              </motion.p>

              {/* 阐释 */}
              <motion.div
                className="bg-yunbai/50 rounded-xl p-6 border-l-4 border-qinglv"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <h3 className="text-xuanqing font-bold mb-3 flex items-center">
                  <span className="w-2 h-2 bg-qinglv rounded-full mr-2" />
                  阐释
                </h3>
                <p className="text-xuanqing/70 leading-relaxed">
                  {currentQuote.interpretation}
                </p>
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* 按钮组 */}
        <motion.div
          className="flex justify-center gap-4 mt-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <motion.button
            className="dao-button"
            onClick={handleDailyQuote}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isFlipping}
          >
            📅 今日一言
          </motion.button>
          <motion.button
            className="dao-button bg-jinsha/90 hover:bg-jinsha"
            onClick={handleNextQuote}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            disabled={isFlipping}
          >
            🎲 随机一言
          </motion.button>
        </motion.div>

        {/* 底部提示 */}
        <motion.p
          className="text-center text-xuanqing/50 text-sm mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          共收录 {daoQuotes.length} 条道教名言 · 每日更新
        </motion.p>
      </div>
    </section>
  );
};

export default DaoQuote;
