/**
 * 背景动效组件 - BackgroundEffect
 *
 * 功能：
 * - 渲染山水渐变背景
 * - 云雾飘动动画
 * - 水波涟漪效果
 *
 * 使用场景：放置于页面底层，营造东方意境氛围
 */

import React from 'react';
import { motion } from 'framer-motion';

const BackgroundEffect = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-mountain-water">
      {/* 云雾层 1 */}
      <motion.div
        className="absolute top-20 left-0 w-96 h-96 rounded-full bg-gradient-radial from-qinglv/10 to-transparent blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* 云雾层 2 */}
      <motion.div
        className="absolute top-40 right-20 w-[500px] h-[500px] rounded-full bg-gradient-radial from-xuanqing/8 to-transparent blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, 60, 0],
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 5
        }}
      />

      {/* 云雾层 3 */}
      <motion.div
        className="absolute bottom-32 left-1/3 w-80 h-80 rounded-full bg-gradient-radial from-jinsha/10 to-transparent blur-3xl"
        animate={{
          x: [0, 60, 0],
          y: [0, -40, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 10
        }}
      />

      {/* 水波涟漪效果 - 装饰性圆圈 */}
      <div className="absolute bottom-1/4 right-1/4">
        <motion.div
          className="w-32 h-32 rounded-full border-2 border-qinglv/20"
          animate={{
            scale: [1, 2.5, 2.5],
            opacity: [0.5, 0, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut"
          }}
        />
        <motion.div
          className="absolute top-0 left-0 w-32 h-32 rounded-full border-2 border-qinglv/20"
          animate={{
            scale: [1, 2.5, 2.5],
            opacity: [0.5, 0, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeOut",
            delay: 2
          }}
        />
      </div>

      {/* 装饰性山水纹理 - 使用渐变模拟 */}
      <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-xuanqing/5 to-transparent" />

      {/* 顶部淡化效果 */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-yunbai/50 to-transparent" />
    </div>
  );
};

export default BackgroundEffect;
