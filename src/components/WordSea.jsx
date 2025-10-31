/**
 * 词海观道页面组件 - WordSea
 *
 * 功能：
 * - 让用户输入或浏览道教词汇，获取清晰、通俗又有深度的解释
 * - 搜索功能：支持模糊匹配
 * - 词条展示：卡片式布局，点击展开详情
 * - 延伸词汇：相关词汇标签
 * - 水墨风格视觉效果
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { daoWords, categories, searchWords } from '../data/daoWords';

const WordSea = () => {
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [searchKeyword, setSearchKeyword] = useState('');
  const [expandedCard, setExpandedCard] = useState(null);
  const [focusedCard, setFocusedCard] = useState(null);

  // 筛选词汇
  const filteredWords = () => {
    let words = searchKeyword ? searchWords(searchKeyword) : daoWords;
    if (selectedCategory !== '全部') {
      words = words.filter(w => w.category === selectedCategory);
    }
    return words;
  };

  const displayWords = filteredWords();

  // 清空搜索
  const clearSearch = () => {
    setSearchKeyword('');
  };

  // 处理卡片点击展开
  const handleCardExpand = (wordId) => {
    if (expandedCard === wordId) {
      setExpandedCard(null);
      setFocusedCard(null);
    } else {
      setExpandedCard(wordId);
      setFocusedCard(wordId);
    }
  };

  // 获取延伸词汇数据
  const getExtendedWords = (word) => {
    if (!word || !word.tags) return [];
    return daoWords.filter(w =>
      w.id !== word.id &&
      word.tags.some(tag => w.tags.includes(tag))
    ).slice(0, 4);
  };

  return (
    <section id="word-sea" className="min-h-screen py-24 px-6 relative">
      {/* 云纹背景装饰 */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 rounded-full bg-qinglv/10 blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 rounded-full bg-jinsha/8 blur-3xl animate-float" style={{ animationDelay: '5s' }} />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* 标题区域 */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* 主标题 */}
          <h1 className="text-5xl md:text-6xl font-bold text-xuanqing mb-4 tracking-widest font-serif-sc">
            词海观道
          </h1>

          {/* 金色下划线动画 */}
          <motion.div
            className="w-32 h-1 bg-gradient-to-r from-jinsha to-qinglv mx-auto mb-6"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          />

          {/* 副标题 */}
          <p className="text-qinglv/80 text-lg md:text-xl font-light tracking-wide">
            观一词以见道，入一念而知心
          </p>
        </motion.div>

        {/* 搜索区域 */}
        <motion.div
          className="max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="relative">
            {/* 搜索框 */}
            <input
              type="text"
              placeholder="输入关键词，如：无为、太上老君、丹田..."
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
              className="w-full px-8 py-5 rounded-full bg-white/90 backdrop-blur-sm border-2 border-qinglv/30 focus:border-qinglv focus:outline-none text-xuanqing text-lg shadow-xl transition-all duration-300 placeholder-xuanqing/50"
            />

            {/* 搜索图标 */}
            <span className="absolute left-6 top-1/2 transform -translate-y-1/2 text-3xl text-qinglv/60">
              🔍
            </span>

            {/* 清空按钮 */}
            {searchKeyword && (
              <motion.button
                onClick={clearSearch}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 text-xl text-qinglv/60 hover:text-qinglv transition-colors"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                ✕
              </motion.button>
            )}
          </div>

          {/* 搜索提示 */}
          {searchKeyword && (
            <motion.p
              className="text-center mt-3 text-xuanqing/60 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              找到 {displayWords.length} 个相关词汇
            </motion.p>
          )}
        </motion.div>

        {/* 类别筛选 */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button
            onClick={() => setSelectedCategory('全部')}
            className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
              selectedCategory === '全部'
                ? 'bg-qinglv text-white shadow-lg scale-105'
                : 'bg-white/70 text-xuanqing hover:bg-white hover:shadow-md'
            }`}
          >
            全部 ({daoWords.length})
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full transition-all duration-300 font-medium ${
                selectedCategory === category
                  ? 'bg-qinglv text-white shadow-lg scale-105'
                  : 'bg-white/70 text-xuanqing hover:bg-white hover:shadow-md'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* 词汇卡片网格 */}
        <AnimatePresence mode="wait">
          {displayWords.length > 0 ? (
            <motion.div
              key="content"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              {displayWords.map((word, index) => (
                <motion.div
                  key={word.id}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  onMouseEnter={() => setFocusedCard(word.id)}
                  onMouseLeave={() => setFocusedCard(null)}
                >
                  {/* 卡片主体 */}
                  <motion.div
                    className={`dao-card p-8 cursor-pointer relative overflow-hidden transition-all duration-300 ${
                      focusedCard && focusedCard !== word.id ? 'opacity-60' : 'opacity-100'
                    }`}
                    onClick={() => handleCardExpand(word.id)}
                    whileHover={{ y: -8, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {/* 背景装饰 */}
                    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-radial from-qinglv/20 to-transparent blur-2xl" />

                    {/* 词汇标题 */}
                    <div className="flex items-baseline mb-4">
                      <h3 className="text-3xl font-bold text-xuanqing group-hover:text-qinglv transition-colors">
                        {word.word}
                      </h3>
                      <span className="ml-3 text-sm text-xuanqing/60 font-serif-sc">
                        {word.pinyin}
                      </span>
                    </div>

                    {/* 类别标签 */}
                    <span className="inline-block px-4 py-2 bg-qinglv/20 text-qinglv rounded-full text-sm font-medium mb-4">
                      {word.category}
                    </span>

                    {/* 简释 */}
                    <p className="text-xuanqing/70 leading-relaxed text-lg mb-4 font-light">
                      {word.shortDesc}
                    </p>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {word.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-xuanqing/10 text-xuanqing/60 rounded-full text-xs"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>

                    {/* 展开指示 */}
                    <div className={`flex items-center justify-between text-qinglv text-sm font-medium transition-all duration-300 ${
                      expandedCard === word.id ? 'text-jinsha' : ''
                    }`}>
                      <span>{expandedCard === word.id ? '收起详情' : '查看详情'}</span>
                      <motion.svg
                        className="w-5 h-5"
                        animate={{ rotate: expandedCard === word.id ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </motion.svg>
                    </div>
                  </motion.div>

                  {/* 展开详情 */}
                  <AnimatePresence>
                    {expandedCard === word.id && (
                      <motion.div
                        className="absolute top-full left-0 right-0 z-20 mt-2 dao-card p-8 shadow-2xl"
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        onClick={(e) => e.stopPropagation()}
                      >
                        {/* 返回上层按钮 */}
                        <button
                          onClick={() => handleCardExpand(word.id)}
                          className="mb-4 flex items-center gap-2 text-qinglv hover:text-jinsha transition-colors text-sm font-medium"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                          </svg>
                          返回上层
                        </button>

                        {/* 深解 */}
                        <div className="mb-6">
                          <h4 className="text-xl font-bold text-xuanqing mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 bg-jinsha rounded-full"></span>
                            深解
                          </h4>
                          <p className="text-xuanqing/80 leading-relaxed text-lg font-light whitespace-pre-line">
                            {word.fullDesc}
                          </p>
                        </div>

                        {/* 经典引用 */}
                        {word.classic && (
                          <div className="mb-6 p-4 bg-qinglv/10 rounded-xl border-l-4 border-jinsha">
                            <h4 className="text-lg font-bold text-xuanqing mb-2 flex items-center gap-2">
                              <span className="text-xl">📜</span>
                              经典引用
                            </h4>
                            <p className="text-xuanqing/80 italic leading-relaxed font-serif-sc">
                              {word.classic}
                            </p>
                          </div>
                        )}

                        {/* 延伸词汇 */}
                        <div>
                          <h4 className="text-lg font-bold text-xuanqing mb-3 flex items-center gap-2">
                            <span className="w-2 h-2 bg-qinglv rounded-full"></span>
                            延伸词汇
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {getExtendedWords(word).map((extendedWord) => (
                              <motion.button
                                key={extendedWord.id}
                                onClick={() => handleCardExpand(extendedWord.id)}
                                className="px-4 py-2 bg-white/60 hover:bg-white border border-qinglv/30 rounded-lg text-xuanqing hover:text-qinglv transition-all duration-300 text-sm font-medium"
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                              >
                                {extendedWord.word}
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* 无结果提示 */
            <motion.div
              key="no-results"
              className="text-center py-32"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <div className="text-6xl mb-6">😔</div>
              <p className="text-2xl text-xuanqing mb-4 font-serif-sc">
                未寻得此道
              </p>
              <p className="text-lg text-xuanqing/60">
                请换个关键词再观之
              </p>
              <motion.button
                onClick={clearSearch}
                className="mt-8 dao-button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                清空搜索
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 底部箴言 */}
        <motion.div
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <div className="dao-card p-8 bg-gradient-to-br from-qinglv/5 to-jinsha/5 border-l-4 border-jinsha">
            <p className="text-xl text-xuanqing/80 font-serif-sc italic leading-relaxed">
              「观一词以见道，入一念而知心」
            </p>
            <p className="text-sm text-xuanqing/50 mt-4">
              — 道家修心法门
            </p>
          </div>
        </motion.div>

        {/* 统计信息 */}
        <motion.div
          className="text-center text-xuanqing/50 text-sm mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          词海观道 · 共收录 {daoWords.length} 个道教词汇 · 道法自然
        </motion.div>
      </div>
    </section>
  );
};

export default WordSea;