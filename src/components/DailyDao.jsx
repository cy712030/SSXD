/**
 * 玄道日用页面组件 - DailyDao
 *
 * 功能：
 * - 展示日常修行指南
 * - 四季养生建议
 * - 静坐冥想指导
 * - 每日修行清单
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { dailyPracticeData, getCurrentSeasonAdvice, getCurrentHourAdvice } from '../data/dailyPractice';

const DailyDao = () => {
  const [activeSection, setActiveSection] = useState('routine');
  const currentSeason = getCurrentSeasonAdvice();
  const currentHour = getCurrentHourAdvice();

  return (
    <section id="daily-dao" className="min-h-screen py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-xuanqing mb-4 tracking-widest">
            玄道日用
          </h1>
          <p className="text-qinglv/80 text-lg">
            将道家智慧融入日常生活
          </p>
        </motion.div>

        {/* 当前时辰提示 */}
        <motion.div
          className="dao-card p-6 mb-8 bg-gradient-to-r from-qinglv/10 to-jinsha/10"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl">🕐</span>
            <div>
              <h3 className="text-xl font-bold text-xuanqing">
                {currentHour.time} - {currentHour.period}
              </h3>
              <p className="text-xuanqing/70">{currentHour.organ} · {currentHour.principle}</p>
            </div>
          </div>
        </motion.div>

        {/* 导航标签 */}
        <div className="flex flex-wrap gap-3 mb-8 justify-center">
          {[
            { id: 'routine', label: '一日作息', icon: '🌞' },
            { id: 'season', label: '四季养生', icon: '🍃' },
            { id: 'meditation', label: '静坐指南', icon: '🧘' },
            { id: 'checklist', label: '每日清单', icon: '✓' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveSection(tab.id)}
              className={`px-5 py-2 rounded-full transition-all ${
                activeSection === tab.id
                  ? 'bg-qinglv text-white shadow-lg'
                  : 'bg-white/80 text-xuanqing hover:bg-qinglv/20'
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* 内容区域 */}
        <motion.div
          key={activeSection}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* 一日作息 */}
          {activeSection === 'routine' && (
            <div className="space-y-4">
              <h2 className="text-2xl font-bold text-xuanqing mb-6">
                {dailyPracticeData.dailyRoutine.title}
              </h2>
              {dailyPracticeData.dailyRoutine.schedule.map((item, index) => (
                <motion.div
                  key={index}
                  className="dao-card p-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-shrink-0 md:w-40">
                      <div className="bg-qinglv text-white px-4 py-2 rounded-lg text-center font-bold">
                        {item.time}
                      </div>
                      <div className="text-center text-xuanqing/60 text-sm mt-1">
                        {item.organ}
                      </div>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-xuanqing mb-2">
                        {item.period}时段
                      </h3>
                      <ul className="space-y-1 mb-3">
                        {item.activities.map((act, idx) => (
                          <li key={idx} className="text-xuanqing/70 text-sm flex items-start gap-2">
                            <span className="text-qinglv">•</span>
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="text-xs text-xuanqing/60 italic">{item.principle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* 四季养生 */}
          {activeSection === 'season' && (
            <div>
              <div className="dao-card p-8 mb-6 bg-gradient-to-br from-qinglv/10 to-jinsha/10">
                <h2 className="text-2xl font-bold text-xuanqing mb-4">
                  当前季节：{currentSeason.season}
                </h2>
                <p className="text-lg text-qinglv mb-4">{currentSeason.principle}</p>
                <p className="text-xuanqing/70 mb-6">{currentSeason.features}</p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="font-bold text-xuanqing mb-3">养生要点</h3>
                    <ul className="space-y-2">
                      {currentSeason.practices.map((p, i) => (
                        <li key={i} className="text-xuanqing/70 text-sm flex items-start gap-2">
                          <span className="text-qinglv">✓</span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-bold text-xuanqing mb-3">注意禁忌</h3>
                    <ul className="space-y-2">
                      {currentSeason.taboos.map((t, i) => (
                        <li key={i} className="text-xuanqing/70 text-sm flex items-start gap-2">
                          <span className="text-red-500">✗</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-qinglv/20">
                  <p className="text-xuanqing/60 italic text-center">{currentSeason.quote}</p>
                </div>
              </div>

              {/* 其他季节 */}
              <div className="grid md:grid-cols-2 gap-6">
                {dailyPracticeData.seasonalPractice.seasons.filter(s => s !== currentSeason).map((season, index) => (
                  <div key={index} className="dao-card p-6">
                    <h3 className="text-xl font-bold text-xuanqing mb-2">{season.season}</h3>
                    <p className="text-qinglv text-sm mb-3">{season.principle}</p>
                    <p className="text-xuanqing/70 text-sm">{season.features}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 静坐指南 */}
          {activeSection === 'meditation' && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-xuanqing">
                {dailyPracticeData.meditationGuide.title}
              </h2>

              {/* 准备工作 */}
              <div className="dao-card p-6">
                <h3 className="text-xl font-bold text-xuanqing mb-4">
                  {dailyPracticeData.meditationGuide.preparations.title}
                </h3>
                <ul className="space-y-2">
                  {dailyPracticeData.meditationGuide.preparations.items.map((item, i) => (
                    <li key={i} className="text-xuanqing/70 flex items-start gap-2">
                      <span className="text-qinglv">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 坐姿要领 */}
              <div className="dao-card p-6">
                <h3 className="text-xl font-bold text-xuanqing mb-4">
                  {dailyPracticeData.meditationGuide.postures.title}
                </h3>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {dailyPracticeData.meditationGuide.postures.methods.map((method, i) => (
                    <div key={i} className="bg-yunbai/50 rounded-lg p-4 text-center">
                      <h4 className="font-bold text-xuanqing mb-2">{method.name}</h4>
                      <p className="text-xs text-xuanqing/60 mb-2">{method.difficulty}</p>
                      <p className="text-sm text-xuanqing/70">{method.description}</p>
                    </div>
                  ))}
                </div>
                <div className="bg-qinglv/10 rounded-lg p-4">
                  <h4 className="font-bold text-xuanqing mb-3">关键要点</h4>
                  <ul className="grid md:grid-cols-2 gap-2">
                    {dailyPracticeData.meditationGuide.postures.keyPoints.map((point, i) => (
                      <li key={i} className="text-xuanqing/70 text-sm flex items-start gap-2">
                        <span className="text-qinglv">▸</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 时长建议 */}
              <div className="dao-card p-6 bg-gradient-to-r from-qinglv/10 to-jinsha/10">
                <h3 className="text-xl font-bold text-xuanqing mb-4">时长建议</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-qinglv mb-2">
                      {dailyPracticeData.meditationGuide.duration.beginner}
                    </div>
                    <div className="text-sm text-xuanqing/60">初学者</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-qinglv mb-2">
                      {dailyPracticeData.meditationGuide.duration.intermediate}
                    </div>
                    <div className="text-sm text-xuanqing/60">进阶者</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-qinglv mb-2">
                      {dailyPracticeData.meditationGuide.duration.advanced}
                    </div>
                    <div className="text-sm text-xuanqing/60">高级者</div>
                  </div>
                </div>
                <p className="text-center text-xuanqing/60 text-sm mt-4 italic">
                  {dailyPracticeData.meditationGuide.duration.note}
                </p>
              </div>
            </div>
          )}

          {/* 每日清单 */}
          {activeSection === 'checklist' && (
            <div>
              <h2 className="text-2xl font-bold text-xuanqing mb-6">
                {dailyPracticeData.dailyChecklist.title}
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="dao-card p-6">
                  <h3 className="text-xl font-bold text-qinglv mb-4 flex items-center gap-2">
                    <span>🌅</span> 早晨
                  </h3>
                  <ul className="space-y-3">
                    {dailyPracticeData.dailyChecklist.morning.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <input type="checkbox" className="mt-1 w-5 h-5 text-qinglv" />
                        <span className="text-xuanqing/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="dao-card p-6">
                  <h3 className="text-xl font-bold text-qinglv mb-4 flex items-center gap-2">
                    <span>☀️</span> 日间
                  </h3>
                  <ul className="space-y-3">
                    {dailyPracticeData.dailyChecklist.daytime.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <input type="checkbox" className="mt-1 w-5 h-5 text-qinglv" />
                        <span className="text-xuanqing/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="dao-card p-6">
                  <h3 className="text-xl font-bold text-qinglv mb-4 flex items-center gap-2">
                    <span>🌙</span> 晚间
                  </h3>
                  <ul className="space-y-3">
                    {dailyPracticeData.dailyChecklist.evening.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <input type="checkbox" className="mt-1 w-5 h-5 text-qinglv" />
                        <span className="text-xuanqing/70">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default DailyDao;
