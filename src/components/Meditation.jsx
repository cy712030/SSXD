/**
 * 清静之境冥想组件 - Meditation
 *
 * 功能：
 * - 冥想计时器
 * - 呼吸引导
 * - 背景音效（模拟）
 * - 宁静的视觉氛围
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Meditation = () => {
  const [isActive, setIsActive] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(10); // 分钟
  const [breathPhase, setBreathPhase] = useState('inhale'); // inhale, hold, exhale

  // 计时器
  useEffect(() => {
    let interval = null;
    if (isActive && time < duration * 60) {
      interval = setInterval(() => {
        setTime(time => time + 1);
      }, 1000);
    } else if (time >= duration * 60) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, time, duration]);

  // 呼吸引导（简化版）
  useEffect(() => {
    if (!isActive) return;
    const breathCycle = setInterval(() => {
      setBreathPhase(phase => {
        if (phase === 'inhale') return 'hold';
        if (phase === 'hold') return 'exhale';
        return 'inhale';
      });
    }, 4000); // 4秒一个阶段
    return () => clearInterval(breathCycle);
  }, [isActive]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleStart = () => {
    setIsActive(true);
    setTime(0);
  };

  const handlePause = () => {
    setIsActive(false);
  };

  const handleReset = () => {
    setIsActive(false);
    setTime(0);
  };

  const breathGuide = {
    inhale: { text: '吸气', color: 'from-qinglv to-qinglv/50' },
    hold: { text: '屏息', color: 'from-jinsha to-jinsha/50' },
    exhale: { text: '呼气', color: 'from-xuanqing to-xuanqing/50' }
  };

  return (
    <section id="meditation" className="min-h-screen py-24 px-6 relative overflow-hidden">
      {/* 动态背景 */}
      <div className="fixed inset-0 -z-10">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-yunbai via-qinglv/5 to-xuanqing/5"
          animate={{
            background: isActive
              ? [
                  'linear-gradient(to bottom right, #F5F5F0, rgba(74, 174, 155, 0.05), rgba(27, 43, 46, 0.05))',
                  'linear-gradient(to bottom right, #F5F5F0, rgba(74, 174, 155, 0.1), rgba(27, 43, 46, 0.1))',
                  'linear-gradient(to bottom right, #F5F5F0, rgba(74, 174, 155, 0.05), rgba(27, 43, 46, 0.05))'
                ]
              : 'linear-gradient(to bottom right, #F5F5F0, rgba(74, 174, 155, 0.05), rgba(27, 43, 46, 0.05))'
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        {isActive && (
          <>
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-qinglv/10 blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-xuanqing/10 blur-3xl"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.6, 0.3]
              }}
              transition={{ duration: 6, repeat: Infinity, delay: 3 }}
            />
          </>
        )}
      </div>

      <div className="max-w-4xl mx-auto">
        {/* 标题 */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-xuanqing mb-4 tracking-widest">
            清静之境
          </h1>
          <p className="text-qinglv/80 text-lg">
            冥想静心 · 回归内在宁静
          </p>
        </motion.div>

        {/* 主冥想区域 */}
        <motion.div
          className="dao-card p-12 text-center relative overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          {/* 呼吸引导圆圈 */}
          <div className="relative mb-12">
            <motion.div
              className={`w-64 h-64 mx-auto rounded-full bg-gradient-to-br ${breathGuide[breathPhase].color} shadow-2xl flex items-center justify-center`}
              animate={{
                scale: breathPhase === 'inhale' ? 1.2 : breathPhase === 'hold' ? 1.2 : 0.8
              }}
              transition={{ duration: 3.5, ease: 'easeInOut' }}
            >
              <AnimatePresence mode="wait">
                {isActive && (
                  <motion.div
                    key={breathPhase}
                    className="text-white text-2xl font-bold"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.5 }}
                  >
                    {breathGuide[breathPhase].text}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* 外围光环 */}
            {isActive && (
              <>
                <motion.div
                  className="absolute inset-0 w-64 h-64 mx-auto rounded-full border-4 border-qinglv/30"
                  animate={{
                    scale: [1, 1.5, 1.5],
                    opacity: [0.5, 0, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute inset-0 w-64 h-64 mx-auto rounded-full border-4 border-qinglv/30"
                  animate={{
                    scale: [1, 1.5, 1.5],
                    opacity: [0.5, 0, 0]
                  }}
                  transition={{ duration: 4, repeat: Infinity, delay: 2 }}
                />
              </>
            )}
          </div>

          {/* 计时显示 */}
          <motion.div
            className="text-6xl font-bold text-xuanqing mb-8 font-mono"
            animate={{ opacity: isActive ? [1, 0.7, 1] : 1 }}
            transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
          >
            {formatTime(time)}
          </motion.div>

          {/* 时长选择 */}
          {!isActive && time === 0 && (
            <motion.div
              className="mb-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <p className="text-xuanqing/60 mb-4">选择冥想时长</p>
              <div className="flex justify-center gap-4">
                {[5, 10, 15, 20, 30].map(min => (
                  <button
                    key={min}
                    onClick={() => setDuration(min)}
                    className={`px-6 py-3 rounded-full transition-all ${
                      duration === min
                        ? 'bg-qinglv text-white shadow-lg'
                        : 'bg-white/80 text-xuanqing hover:bg-qinglv/20'
                    }`}
                  >
                    {min}分钟
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* 控制按钮 */}
          <div className="flex justify-center gap-4">
            {!isActive && time === 0 && (
              <motion.button
                className="dao-button text-lg px-8 py-4"
                onClick={handleStart}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🧘 开始冥想
              </motion.button>
            )}
            {isActive && (
              <motion.button
                className="dao-button bg-jinsha/90 hover:bg-jinsha text-lg px-8 py-4"
                onClick={handlePause}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ⏸ 暂停
              </motion.button>
            )}
            {!isActive && time > 0 && time < duration * 60 && (
              <>
                <motion.button
                  className="dao-button text-lg px-8 py-4"
                  onClick={handleStart}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ▶️ 继续
                </motion.button>
                <motion.button
                  className="dao-button bg-xuanqing/90 hover:bg-xuanqing text-lg px-8 py-4"
                  onClick={handleReset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  🔄 重置
                </motion.button>
              </>
            )}
            {time >= duration * 60 && (
              <motion.div
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <p className="text-2xl text-qinglv mb-4">✨ 冥想完成</p>
                <motion.button
                  className="dao-button text-lg px-8 py-4"
                  onClick={handleReset}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  再来一次
                </motion.button>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* 引导文字 */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <div className="dao-card p-8 bg-gradient-to-br from-qinglv/5 to-jinsha/5">
            <h3 className="text-xl font-bold text-xuanqing mb-4">冥想指引</h3>
            <div className="space-y-3 text-xuanqing/70 text-left max-w-2xl mx-auto">
              <p>• 选择一个安静舒适的环境，盘坐或坐在椅子上</p>
              <p>• 闭上眼睛，放松全身，让呼吸自然流动</p>
              <p>• 跟随屏幕上的呼吸引导：吸气、屏息、呼气</p>
              <p>• 如有杂念浮现，不要排斥，让它自然流走</p>
              <p>• 保持觉知，回归当下，感受内在的宁静</p>
            </div>
          </div>

          <motion.p
            className="mt-6 text-qinglv/70 italic"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            「人能常清静，天地悉皆归」—— 《清静经》
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default Meditation;
