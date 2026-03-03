import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ChevronRight, BookOpen, FileText } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/projects', label: 'Projects' },
    { path: '/blog', label: 'Blog', icon: BookOpen },
    { path: '/case-studies', label: 'Case Studies', icon: FileText },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
<nav className="fixed top-0 left-0 right-0 z-50 
bg-bg-page/90 backdrop-blur-sm 
border-b border-primary-500/20 
shadow-[0_6px_30px_rgba(0,255,136,0.3)]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3 group">
  <div className="flex items-center space-x-2 font-mono text-sm tracking-wide">
    
    {/* Live dot */}
   <div className="relative flex items-center justify-center">
  <span className="absolute w-4 h-4 bg-green-400 rounded-full animate-ping opacity-75" />
  <span className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_12px_#22c55e]" />
</div>

    <span className="text-green-400">ritvik</span>
    <span className="text-neutral-500">@</span>
    <span className="text-blue-400">ap-south-1</span>
    <span className="text-neutral-500">:</span>
    <span className="text-red-400">~/infra</span>
    <span className="text-primary-500">$</span>

  </div>
</Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="relative px-3 py-2 text-sm font-medium transition-all duration-200 group flex items-center gap-2"
                  >
                    {IconComponent && (
                      <IconComponent 
                        size={16} 
                        className={`${
                          isActive(item.path)
                            ? 'text-primary-500'
                            : 'text-neutral-200 group-hover:text-primary-500'
                        }`}
                      />
                    )}
                    <span
                      className={`font-mono ${
                        isActive(item.path)
                          ? 'text-primary-500'
                          : 'text-neutral-200 group-hover:text-primary-500'
                      }`}
                    >
                      {item.label}
                    </span>
                    {isActive(item.path) && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-6 h-1 bg-primary-500 rounded-full"
                        initial={false}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-neutral-200 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-elevated border-t border-neutral-700"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={`flex items-center justify-between px-3 py-3 rounded-md text-base font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? 'text-primary-500 bg-bg-surface border-l-2 border-primary-500'
                        : 'text-neutral-200 hover:text-primary-500 hover:bg-bg-surface'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {IconComponent && (
                        <IconComponent 
                          size={16} 
                          className={`${
                            isActive(item.path) ? 'text-primary-500' : ''
                          }`}
                        />
                      )}
                      <span className="font-mono">$ {item.label.toLowerCase()}</span>
                    </div>
                    <ChevronRight
                      size={16}
                      className={`transition-transform ${
                        isActive(item.path) ? 'text-primary-500' : ''
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </nav>
    </>
  );
};
