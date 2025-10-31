/**
 * 页脚组件 - Footer
 *
 * 功能：
 * - 展示版权信息
 * - 展示项目理念
 * - 优雅的金砂色文字
 *
 * 扩展点：
 * - 可添加社交媒体链接
 * - 可添加联系方式
 * - 可添加友情链接
 * - 可添加备案信息
 */

import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-20 py-8 bg-gradient-to-t from-xuanqing/5 to-transparent">
      <div className="max-w-7xl mx-auto px-6">
        {/* 装饰性分割线 */}
        <motion.div
          className="w-32 h-0.5 mx-auto mb-6 bg-gradient-to-r from-transparent via-jinsha to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />

        {/* 主要内容 */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* 版权信息 */}
          <p className="text-jinsha font-medium tracking-wider">
            © {currentYear} 三水玄道 · 道法自然
          </p>

          {/* 项目理念 */}
          <p className="text-xuanqing/70 text-sm tracking-wide">
            以数字之形，承载道家之心
          </p>

          {/* 副标题 */}
          <motion.p
            className="text-qinglv/60 text-xs italic"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            清净无为 · 水善利万物而不争
          </motion.p>
        </motion.div>

        {/* 装饰性元素 - 水波纹 */}
        <div className="mt-8 flex justify-center space-x-2">
          {[0, 1, 2].map((index) => (
            <motion.div
              key={index}
              className="w-2 h-2 rounded-full bg-qinglv/30"
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.3,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>

        {/* 扩展区域 - 未来可添加链接 */}
        {/*
        <div className="mt-6 flex justify-center space-x-6 text-sm text-xuanqing/60">
          <a href="#" className="hover:text-qinglv transition-colors">关于我们</a>
          <a href="#" className="hover:text-qinglv transition-colors">联系方式</a>
          <a href="#" className="hover:text-qinglv transition-colors">隐私政策</a>
        </div>
        */}
      </div>
    </footer>
  );
};

export default Footer;
