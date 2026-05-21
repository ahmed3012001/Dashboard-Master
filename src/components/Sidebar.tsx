import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LayoutDashboard,
  User,
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  Layers,
} from 'lucide-react';
import { ScreenType } from '../types';

interface SidebarProps {
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  userName: string;
  userRole: string;
}

export default function Sidebar({
  activeScreen,
  setActiveScreen,
  isCollapsed,
  setIsCollapsed,
  isMobileOpen,
  setIsMobileOpen,
  userName,
  userRole,
}: SidebarProps) {
  const menuItems = [
    {
      id: 'dashboard' as ScreenType,
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Overview & Analytics',
    },
    {
      id: 'profile' as ScreenType,
      label: 'Profile',
      icon: User,
      description: 'Account Information',
    },
    {
      id: 'settings' as ScreenType,
      label: 'Settings',
      icon: Settings,
      description: 'System Preferences',
    },
  ];

  const handleNavClick = (screen: ScreenType) => {
    setActiveScreen(screen);
    setIsMobileOpen(false); // Close mobile drawer when clicked
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between" id="sidebar-container">
      {/* Top Header Section */}
      <div>
        <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-100 dark:border-gray-800" id="sidebar-header">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/20">
            <Layers className="h-5 w-5" />
          </div>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex flex-col"
            >
              <span className="text-base font-bold tracking-tight bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Dashboard Master
              </span>
              <span className="text-[10px] font-medium uppercase tracking-wider text-gray-400 dark:text-gray-500">
                SaaS Admin
              </span>
            </motion.div>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="mt-6 space-y-1.5 px-3">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeScreen === item.id;

            return (
              <button
                key={item.id}
                id={`sidebar-item-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`group relative flex w-full items-center gap-3.5 rounded-xl px-3.5 py-3 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50/70 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400 shadow-[inset_0px_1px_1px_rgba(255,255,255,0.1)]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-900/40 dark:hover:text-gray-100'
                }`}
              >
                {/* Visual active indicator bar */}
                {isActive && (
                  <motion.div
                    layoutId="activeSideIndicator"
                    className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-md bg-blue-600 dark:bg-blue-500"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}

                <div className={`transition-transform duration-200 group-hover:scale-105 ${
                  isActive ? 'text-blue-600 dark:text-blue-400' : 'text-gray-400 dark:text-gray-500 group-hover:text-gray-600 dark:group-hover:text-gray-300'
                }`}>
                  <Icon className="h-5 w-5" />
                </div>

                {!isCollapsed && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex flex-col items-start"
                  >
                    <span>{item.label}</span>
                    <span className="text-[10px] font-normal text-gray-400 dark:text-gray-500 group-hover:text-gray-500 dark:group-hover:text-gray-400">
                      {item.description}
                    </span>
                  </motion.div>
                )}

                {/* Micro tooltip when collapsed */}
                {isCollapsed && (
                  <div className="absolute left-16 z-50 ml-1 scale-0 rounded-lg bg-gray-950 px-2.5 py-1.5 text-xs font-semibold text-white shadow-md transition-all duration-150 origin-left group-hover:scale-100 pointer-events-none whitespace-nowrap dark:bg-gray-800 border border-gray-800 dark:border-gray-700">
                    <p className="font-semibold">{item.label}</p>
                    <p className="text-[10px] text-gray-400">{item.description}</p>
                  </div>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Profile Section + Collapse Control Toggle */}
      <div className="flex flex-col gap-2 p-3 border-t border-gray-100 dark:border-gray-800">
        {/* User Card */}
        {(!isCollapsed || isMobileOpen) && (
          <div className="flex items-center gap-3 rounded-xl bg-gray-50 p-2.5 dark:bg-gray-900/60" id="sidebar-user-card">
            <div className="relative">
              <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-gray-900 text-[11px] font-bold text-blue-600 dark:text-blue-400">
                  {userName ? userName.split(' ').map((n) => n[0]).join('') : 'DM'}
                </div>
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-green-500 dark:border-gray-950" />
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-semibold text-gray-800 dark:text-gray-200">
                {userName || 'User'}
              </span>
              <span className="truncate text-[10px] text-gray-400 dark:text-gray-500">
                {userRole || 'Admin'}
              </span>
            </div>
          </div>
        )}

        {/* Collapse Button (Desktop Only) */}
        <button
          id="sidebar-toggle-button"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hidden md:flex w-full items-center justify-center rounded-xl p-2.5 text-gray-400 hover:bg-gray-50 hover:text-gray-700 dark:hover:bg-gray-900/50 dark:hover:text-gray-200"
        >
          {isCollapsed ? (
            <ChevronRight className="h-4.5 w-4.5" />
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold">
              <ChevronLeft className="h-4.5 w-4.5" />
              <span>Collapse Menu</span>
            </div>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* 1. Desktop Sidebar Container */}
      <motion.aside
        id="desktop-sidebar"
        animate={{ width: isCollapsed ? 76 : 260 }}
        transition={{ type: 'spring', stiffness: 350, damping: 35 }}
        className="hidden md:flex flex-col h-screen fixed top-0 left-0 glass-sidebar z-30 overflow-hidden"
      >
        {sidebarContent}
      </motion.aside>

      {/* 2. Mobile Sidebar Overlay Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            {/* Backdrop layer */}
            <motion.div
              id="mobile-sidebar-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            />
            {/* Sidebar drawer sheet */}
            <motion.aside
              id="mobile-sidebar-drawer"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="md:hidden fixed top-0 bottom-0 left-0 w-72 h-full glass-sidebar z-50 shadow-2xl"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
