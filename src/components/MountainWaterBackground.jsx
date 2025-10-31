/**
 * 淡山水背景组件 - MountainWaterBackground
 *
 * 功能：
 * - 创建淡雅的山水背景效果
 * - 水墨渐变色彩
 * - 云雾飘动动画
 * - 山峦剪影效果
 * - 水波纹装饰
 */

import React from 'react';
import { motion } from 'framer-motion';

const MountainWaterBackground = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      {/* 主背景渐变 */}
      <div className="absolute inset-0 bg-gradient-to-br from-yunbai via-qinglv/5 to-xuanqing/8" />

      {/* 远山剪影 - 第一层 */}
      <div className="absolute bottom-0 left-0 right-0 h-1/3">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,160 C240,120 480,200 720,180 C960,160 1200,100 1440,140 L1440,320 L0,320 Z"
            fill="url(#mountainGradient1)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.5 }}
          />
          <defs>
            <linearGradient id="mountainGradient1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4AAE9B" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#1B2B2E" stopOpacity="0.25" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 中山剪影 - 第二层 */}
      <div className="absolute bottom-0 left-0 right-0 h-1/4">
        <svg
          viewBox="0 0 1440 280"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,140 C240,100 480,180 720,160 C960,140 1200,80 1440,120 L1440,280 L0,280 Z"
            fill="url(#mountainGradient2)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 0.8 }}
          />
          <defs>
            <linearGradient id="mountainGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4AAE9B" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#1B2B2E" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 近山剪影 - 第三层 */}
      <div className="absolute bottom-0 left-0 right-0 h-1/5">
        <svg
          viewBox="0 0 1440 240"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          <motion.path
            d="M0,120 C240,80 480,160 720,140 C960,120 1200,60 1440,100 L1440,240 L0,240 Z"
            fill="url(#mountainGradient3)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, delay: 1.1 }}
          />
          <defs>
            <linearGradient id="mountainGradient3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4AAE9B" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#1B2B2E" stopOpacity="0.35" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* 云雾层 1 - 远景 */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="absolute top-32 left-20 w-96 h-48 rounded-full bg-gradient-radial from-qinglv/20 to-transparent blur-3xl" />
        <div className="absolute top-64 right-32 w-80 h-40 rounded-full bg-gradient-radial from-jinsha/15 to-transparent blur-3xl" />
        <div className="absolute top-48 left-1/2 w-64 h-32 rounded-full bg-gradient-radial from-xuanqing/20 to-transparent blur-3xl" />
      </motion.div>

      {/* 云雾层 2 - 中景 */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{ opacity: [0.2, 0.5, 0.2] }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 5 }}
      >
        <div className="absolute top-40 left-32 w-80 h-32 rounded-full bg-gradient-radial from-qinglv/15 to-transparent blur-3xl" />
        <div className="absolute top-72 right-20 w-96 h-48 rounded-full bg-gradient-radial from-jinsha/10 to-transparent blur-3xl" />
        <div className="absolute top-56 left-1/3 w-72 h-36 rounded-full bg-gradient-radial from-xuanqing/15 to-transparent blur-3xl" />
      </motion.div>

      {/* 云雾层 3 - 近景 */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        animate={{ opacity: [0.1, 0.4, 0.1] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'easeInOut', delay: 10 }}
      >
        <div className="absolute top-24 right-40 w-64 h-32 rounded-full bg-gradient-radial from-qinglv/10 to-transparent blur-3xl" />
        <div className="absolute top-80 left-40 w-80 h-40 rounded-full bg-gradient-radial from-jinsha/10 to-transparent blur-3xl" />
        <div className="absolute top-60 right-1/4 w-56 h-28 rounded-full bg-gradient-radial from-xuanqing/10 to-transparent blur-3xl" />
      </motion.div>

      {/* 水波纹效果 */}
      <div className="absolute bottom-20 right-20 pointer-events-none">
        <motion.div
          className="relative w-32 h-32"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        >
          {/* 多层同心圆水波 */}
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="absolute inset-0 rounded-full border-2 border-qinglv/30"
              animate={{
                scale: [1, 2.5, 2.5],
                opacity: [0.6, 0, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                delay: index * 1.5,
                ease: 'easeOut'
              }}
              style={{
                transform: `scale(${1 + index * 0.2})`
              }}
            />
          ))}
        </motion.div>
      </div>

      {/* 装饰性水墨点 */}
      <div className="absolute top-1/4 left-10 pointer-events-none">
        <motion.div
          className="w-2 h-2 rounded-full bg-qinglv/40"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.4, 0.8, 0.4]
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
      <div className="absolute top-1/3 right-20 pointer-events-none">
        <motion.div
          className="w-3 h-3 rounded-full bg-jinsha/30"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        />
      </div>
      <div className="absolute bottom-1/3 left-1/4 pointer-events-none">
        <motion.div
          className="w-2 h-2 rounded-full bg-xuanqing/40"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4]
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        />
      </div>

      {/* 顶部淡化渐变 */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-yunbai via-yunbai/50 to-transparent pointer-events-none" />

      {/* 底部水波渐变 */}
      <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-xuanqing/20 via-transparent to-transparent pointer-events-none" />

      {/* 飘动的小云朵 */}
      {[1, 2, 3, 4, 5].map((index) => (
        <motion.div
          key={index}
          className="absolute pointer-events-none"
          style={{
            top: `${10 + index * 15}%`,
            left: `${index * 20}%`
          }}
          animate={{
            x: [0, 100, 0],
            y: [0, -20, 0],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{
            duration: 20 + index * 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 2
          }}
        >
          <div className="w-16 h-8 rounded-full bg-gradient-radial from-qinglv/20 to-transparent blur-xl" />
        </motion.div>
      ))}

      {/* 太极阴阳鱼装饰 */}
      <div className="absolute top-20 right-10 pointer-events-none opacity-20">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        >
          <svg width="60" height="60" viewBox="0 0 60 60">
            <circle cx="30" cy="30" r="25" fill="none" stroke="#4AAE9B" strokeWidth="1" opacity="0.5" />
            <path
              d="M30,5 A25,25 0 0,1 30,55 A12.5,12.5 0 0,1 30,30 A12.5,12.5 0 0,0 30,5"
              fill="#4AAE9B"
              opacity="0.3"
            />
            <circle cx="30" cy="17.5" r="4" fill="#F5F5F0" opacity="0.5" />
            <circle cx="30" cy="42.5" r="4" fill="#1B2B2E" opacity="0.5" />
          </svg>
        </motion.div>
      </div>

      {/* 道家符咒装饰文字 */}
      <div className="absolute bottom-32 left-16 pointer-events-none opacity-10">
        <div className="text-6xl font-serif text-xuanqing transform rotate-12">
          道
        </div>
      </div>
      <div className="absolute top-1/2 right-16 pointer-events-none opacity-10">
        <div className="text-5xl font-serif text-qinglv transform -rotate-6">
          德
        </div>
      </div>
      <div className="absolute bottom-1/4 right-1/3 pointer-events-none opacity-10">
        <div className="text-4xl font-serif text-jinsha transform rotate-3">
          无
        </div>
      </div>
    </div>
  );
};

export default MountainWaterBackground;