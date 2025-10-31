/**
 * 道门初启页面组件 - DaoIntro
 *
 * 功能：
 * - 道教入门知识介绍
 * - 历史、信仰、派别、经典、修行指南
 * - 常见问题解答
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { daoIntroData } from '../data/daoIntro';

const DaoIntro = () => {
  const [activeTab, setActiveTab] = useState('what');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const tabs = [
    { id: 'what', label: '什么是道教', icon: '☯️' },
    { id: 'history', label: '道教简史', icon: '📜' },
    { id: 'beliefs', label: '核心信仰', icon: '🙏' },
    { id: 'sects', label: '主要派别', icon: '🏛️' },
    { id: 'classics', label: '重要经典', icon: '📚' },
    { id: 'practice', label: '修行入门', icon: '🧘' },
    { id: 'faq', label: '常见问题', icon: '❓' },
  ];

  return (
    <section id="dao-intro" className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-xuanqing mb-4 tracking-widest">
            道门初启
          </h1>
          <p className="text-qinglv/80 text-lg">
            道家入门指南 · 踏上修行之路
          </p>
        </motion.div>

        {/* 标签导航 */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-3 rounded-full transition-all flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-qinglv text-white shadow-lg scale-105'
                  : 'bg-white/80 text-xuanqing hover:bg-qinglv/20'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* 内容区域 */}
        <motion.div
          key={activeTab}
          className="dao-card p-8 md:p-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 什么是道教 */}
          {activeTab === 'what' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-6">
                {daoIntroData.whatIsDaoism.title}
              </h2>
              <p className="text-xuanqing/80 leading-relaxed mb-6 whitespace-pre-line">
                {daoIntroData.whatIsDaoism.content}
              </p>
              <div className="bg-qinglv/10 rounded-xl p-6">
                <h3 className="text-xl font-bold text-xuanqing mb-4">核心要点</h3>
                <ul className="space-y-3">
                  {daoIntroData.whatIsDaoism.keyPoints.map((point, index) => (
                    <motion.li
                      key={index}
                      className="flex items-start gap-3 text-xuanqing/70"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="text-qinglv mt-1">✓</span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* 道教简史 */}
          {activeTab === 'history' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                {daoIntroData.history.title}
              </h2>
              <div className="space-y-6">
                {daoIntroData.history.timeline.map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex gap-6"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex-shrink-0">
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-qinglv to-xuanqing flex items-center justify-center text-white font-bold text-center p-2 shadow-lg">
                        {item.period}
                      </div>
                    </div>
                    <div className="flex-1 bg-yunbai/50 rounded-xl p-6">
                      <p className="text-xuanqing/80 leading-relaxed">
                        {item.content}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 核心信仰 */}
          {activeTab === 'beliefs' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                {daoIntroData.coreBeliefs.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {daoIntroData.coreBeliefs.beliefs.map((belief, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-br from-qinglv/10 to-jinsha/10 rounded-xl p-6 border-l-4 border-qinglv"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <h3 className="text-xl font-bold text-xuanqing mb-3">
                      {belief.name}
                    </h3>
                    <p className="text-xuanqing/70 leading-relaxed">
                      {belief.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 主要派别 */}
          {activeTab === 'sects' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                {daoIntroData.sects.title}
              </h2>
              <div className="space-y-8">
                {daoIntroData.sects.majorSects.map((sect, index) => (
                  <motion.div
                    key={index}
                    className="dao-card p-6"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-2xl font-bold text-qinglv">
                        {sect.name}
                      </h3>
                      <span className="text-sm text-xuanqing/60">
                        创始人：{sect.founder}
                      </span>
                    </div>
                    <p className="text-xuanqing/80 leading-relaxed mb-4">
                      {sect.description}
                    </p>
                    <div className="bg-yunbai/50 rounded-lg p-4">
                      <h4 className="font-bold text-xuanqing mb-3">主要特点</h4>
                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                        {sect.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xuanqing/70">
                            <span className="text-qinglv">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 重要经典 */}
          {activeTab === 'classics' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                {daoIntroData.classics.title}
              </h2>
              <div className="space-y-6">
                {daoIntroData.classics.books.map((book, index) => (
                  <motion.div
                    key={index}
                    className="bg-gradient-to-r from-qinglv/5 to-jinsha/5 rounded-xl p-6 border-l-4 border-qinglv"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-baseline gap-3 mb-3">
                      <h3 className="text-2xl font-bold text-xuanqing">
                        {book.name}
                      </h3>
                      <span className="text-sm text-xuanqing/60">
                        {book.author}
                      </span>
                    </div>
                    <p className="text-qinglv font-medium mb-3">
                      {book.importance}
                    </p>
                    <p className="text-xuanqing/70 leading-relaxed">
                      {book.content}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 修行入门 */}
          {activeTab === 'practice' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                {daoIntroData.practiceGuide.title}
              </h2>
              <div className="space-y-8">
                {daoIntroData.practiceGuide.steps.map((step, index) => (
                  <motion.div
                    key={index}
                    className="relative"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-qinglv text-white flex items-center justify-center font-bold text-lg shadow-lg">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-xuanqing mb-3">
                          {step.stage}
                        </h3>
                        <p className="text-xuanqing/80 mb-4">{step.content}</p>
                        <div className="bg-yunbai/50 rounded-lg p-4">
                          <h4 className="font-bold text-xuanqing mb-2">实践要点</h4>
                          <ul className="space-y-2">
                            {step.practices.map((practice, idx) => (
                              <li key={idx} className="flex items-start gap-2 text-xuanqing/70">
                                <span className="text-qinglv mt-1">▸</span>
                                <span>{practice}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                    {index < daoIntroData.practiceGuide.steps.length - 1 && (
                      <div className="ml-6 h-8 w-0.5 bg-qinglv/30 my-2" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 常见问题 */}
          {activeTab === 'faq' && (
            <div>
              <h2 className="text-3xl font-bold text-xuanqing mb-8">
                初学者常见问题
              </h2>
              <div className="space-y-4">
                {daoIntroData.faq.map((item, index) => (
                  <motion.div
                    key={index}
                    className="border border-qinglv/20 rounded-xl overflow-hidden"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                      className="w-full flex items-center justify-between p-6 bg-white/50 hover:bg-qinglv/10 transition-colors text-left"
                    >
                      <span className="font-bold text-xuanqing pr-4">
                        {item.question}
                      </span>
                      <span className="text-2xl text-qinglv flex-shrink-0">
                        {expandedFaq === index ? '−' : '+'}
                      </span>
                    </button>
                    {expandedFaq === index && (
                      <motion.div
                        className="p-6 bg-yunbai/30"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                      >
                        <p className="text-xuanqing/70 leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default DaoIntro;
