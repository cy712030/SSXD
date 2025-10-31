/**
 * 导航栏组件 - Navbar
 *
 * 功能：
 * - 响应式导航菜单（桌面端横向，移动端折叠）
 * - Logo 展示："三水玄道"
 * - 导航链接：首页、词海观道、道门初启、玄道日用、道中一言、清静之境、三水之志
 * - 悬停金色浮光效果
 * - 移动端优化：全屏菜单、图标展示、平滑滚动
 *
 * 扩展点：
 * - 可添加路由链接（React Router）
 * - 可添加用户登录状态
 * - 可添加搜索功能
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 监听滚动，改变导航栏样式
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 防止菜单打开时页面滚动
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // 导航菜单项（添加图标）
  const menuItems = [
    { name: '首页', href: '#home', icon: '🏠' },
    { name: '词海观道', href: '#word-sea', icon: '📖' },
    { name: '道门初启', href: '#dao-intro', icon: '🚪' },
    { name: '玄道日用', href: '#daily-dao', icon: '☯️' },
    { name: '道中一言', href: '#dao-quote', icon: '💬' },
    { name: '清静之境', href: '#meditation', icon: '🧘' },
    { name: '三水之志', href: '#about', icon: '🌊' },
  ];

  // 平滑滚动到目标
  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsMenuOpen(false);

    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const offset = 80; // 导航栏高度
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      // 如果是首页，滚动到顶部
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 移动端全屏菜单 */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* 导航栏主体 */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-lg shadow-lg'
            : 'bg-white/80 backdrop-blur-md shadow-md'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo - 左侧 */}
            <motion.div
              className="flex items-center space-x-2 sm:space-x-3 cursor-pointer"
              onClick={(e) => handleNavClick(e, '#home')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {/* 太极图标 */}
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-qinglv to-xuanqing flex items-center justify-center shadow-md">
                <svg className="w-4 h-4 sm:w-6 sm:h-6 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.2" />
                  <path d="M12 2 A10 10 0 0 1 12 22 A5 5 0 0 1 12 12 A5 5 0 0 0 12 2" fill="currentColor" />
                </svg>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-xuanqing tracking-wider">
                三水玄道
              </span>
            </motion.div>

            {/* 桌面端菜单 - 右侧 */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
              {menuItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  className="relative text-xuanqing hover:text-qinglv transition-colors duration-300 font-medium text-sm lg:text-base"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={(e) => handleNavClick(e, item.href)}
                >
                  {item.name}
                  {/* 悬停金色下划线 */}
                  <motion.div
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-jinsha to-qinglv"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>

            {/* 移动端菜单按钮 */}
            <motion.button
              className="md:hidden relative z-50 p-2 rounded-lg bg-white/50 hover:bg-white/80 transition-colors"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              whileTap={{ scale: 0.9 }}
              aria-label={isMenuOpen ? '关闭菜单' : '打开菜单'}
            >
              <motion.div className="relative w-6 h-5 flex flex-col justify-center">
                <motion.span
                  className="absolute h-0.5 w-6 bg-xuanqing rounded-full"
                  animate={{
                    top: isMenuOpen ? '50%' : '20%',
                    transform: isMenuOpen ? 'translateY(-50%) rotate(45deg)' : 'translateY(0) rotate(0)',
                  }}
                  transition={{ duration: 0.3 }}
                />
                <motion.span
                  className="absolute h-0.5 w-6 bg-xuanqing rounded-full"
                  animate={{
                    opacity: isMenuOpen ? 0 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{ top: '50%', transform: 'translateY(-50%)' }}
                />
                <motion.span
                  className="absolute h-0.5 w-6 bg-xuanqing rounded-full"
                  animate={{
                    top: isMenuOpen ? '50%' : '80%',
                    transform: isMenuOpen ? 'translateY(-50%) rotate(-45deg)' : 'translateY(0) rotate(0)',
                  }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </motion.button>
          </div>
        </div>

        {/* 移动端全屏菜单 */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="fixed inset-0 top-0 right-0 bottom-0 left-0 z-50 md:hidden"
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              {/* 菜单背景 */}
              <div className="absolute inset-0 bg-gradient-to-br from-yunbai via-qinglv/10 to-xuanqing/5">
                {/* 装饰性元素 */}
                <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-qinglv/10 blur-3xl" />
                <div className="absolute bottom-20 right-10 w-40 h-40 rounded-full bg-jinsha/10 blur-3xl" />
              </div>

              {/* 菜单头部 */}
              <div className="relative flex items-center justify-between px-6 py-8 border-b border-qinglv/20">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-qinglv to-xuanqing flex items-center justify-center shadow-lg">
                    <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
                      <circle cx="12" cy="12" r="10" fill="currentColor" fillOpacity="0.2" />
                      <path d="M12 2 A10 10 0 0 1 12 22 A5 5 0 0 1 12 12 A5 5 0 0 0 12 2" fill="currentColor" />
                    </svg>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-xuanqing">三水玄道</h2>
                    <p className="text-sm text-xuanqing/60">以清净之心，入玄妙之道</p>
                  </div>
                </div>

                {/* 关闭按钮 */}
                <motion.button
                  className="p-2 rounded-full bg-white/50 hover:bg-white/80 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                  whileTap={{ scale: 0.9 }}
                  aria-label="关闭菜单"
                >
                  <svg className="w-6 h-6 text-xuanqing" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </motion.button>
              </div>

              {/* 菜单项 */}
              <div className="relative px-6 py-8 overflow-y-auto h-full">
                <div className="space-y-4">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      className="flex items-center space-x-4 p-4 rounded-xl bg-white/60 hover:bg-white/80 transition-all duration-300 group"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.02, x: 10 }}
                      onClick={(e) => handleNavClick(e, item.href)}
                    >
                      {/* 图标 */}
                      <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-qinglv/20 to-jinsha/20 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </div>

                      {/* 文字内容 */}
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-xuanqing group-hover:text-qinglv transition-colors">
                          {item.name}
                        </h3>
                        <p className="text-sm text-xuanqing/60">
                          {item.name === '首页' && '返回主页'}
                          {item.name === '词海观道' && '探索道家词汇'}
                          {item.name === '道门初启' && '入门修行指南'}
                          {item.name === '玄道日用' && '日常修行实践'}
                          {item.name === '道中一言' && '每日智慧箴言'}
                          {item.name === '清静之境' && '冥想静心空间'}
                          {item.name === '三水之志' && '项目愿景使命'}
                        </p>
                      </div>

                      {/* 箭头 */}
                      <svg className="w-5 h-5 text-qinglv/50 group-hover:text-qinglv group-hover:translate-x-2 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </motion.a>
                  ))}
                </div>

                {/* 底部装饰 */}
                <div className="mt-16 text-center">
                  <p className="text-xuanqing/60 text-sm italic">
                    「道法自然 · 清静无为」
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
