import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  Search,
  Menu,
  Sun,
  Moon,
  ChevronDown,
  User,
  Settings,
  LogOut,
  X,
  Check,
  CheckCheck,
} from 'lucide-react';
import { NotificationItem, ScreenType } from '../types';

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
  isMobileOpen: boolean;
  setIsMobileOpen: (open: boolean) => void;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  activeScreen: ScreenType;
  setActiveScreen: (screen: ScreenType) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userName: string;
  userRole: string;
  userAvatar: string;
}

export default function Navbar({
  darkMode,
  setDarkMode,
  isMobileOpen,
  setIsMobileOpen,
  notifications,
  setNotifications,
  activeScreen,
  setActiveScreen,
  searchQuery,
  setSearchQuery,
  userName,
  userRole,
  userAvatar,
}: NavbarProps) {
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  // Handle clicking outside to close popups
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleDeleteNotif = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const getNotifColor = (type: string) => {
    switch (type) {
      case 'success':
        return 'bg-emerald-500';
      case 'warning':
        return 'bg-amber-500';
      case 'error':
        return 'bg-rose-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <header
      id="top-navbar"
      className="sticky top-0 z-20 flex h-16 w-full items-center justify-between glass-navbar px-4 md:px-8"
    >
      {/* Search / Left Side controls */}
      <div className="flex flex-1 items-center gap-4">
        {/* Mobile menu trigger */}
        <button
          id="mobile-drawer-trigger"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-100 text-gray-500 hover:bg-gray-50 md:hidden dark:border-gray-800 dark:text-gray-400 dark:hover:bg-gray-950"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Dynamic Search Box */}
        <div className="relative max-w-xs md:max-w-md w-full hidden sm:block" id="navbar-search-container">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 dark:text-gray-500">
            <Search className="h-4 w-4" />
          </div>
          <input
            id="navbar-search-input"
            type="text"
            placeholder={
              activeScreen === 'dashboard'
                ? 'Search active queries, orders, signups...'
                : 'Search page features...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-10 w-full rounded-2xl border border-gray-100/80 bg-gray-50/50 pl-10 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 hover:border-gray-200 focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900/40 dark:text-gray-200 dark:placeholder:text-gray-600 dark:hover:border-gray-800 dark:focus:border-blue-600 dark:focus:bg-gray-950"
          />
          {searchQuery && (
            <button
              id="clear-search-button"
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-3 text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Right Navbar Controls */}
      <div className="flex items-center gap-2 sm:gap-4.5" id="navbar-actions">
        {/* Dark/Light mode toggle */}
        <button
          id="theme-toggler"
          onClick={() => setDarkMode(!darkMode)}
          className="relative flex h-10 w-10 items-center justify-center rounded-2xl border border-transparent bg-gray-50 text-gray-500 transition-colors hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
          title={darkMode ? 'Toggle Light Mode' : 'Toggle Dark Mode'}
        >
          {darkMode ? (
            <Sun className="h-5 w-5 text-amber-500" />
          ) : (
            <Moon className="h-5 w-5 text-indigo-600" />
          )}
        </button>

        {/* Notifications Dropdown */}
        <div className="relative" ref={notifRef} id="notifications-wrapper">
          <button
            id="notifications-bell-trigger"
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gray-50 text-gray-500 transition-colors hover:bg-gray-100 dark:bg-gray-900 dark:text-gray-400 dark:hover:bg-gray-800"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute right-2.5 top-2.5 flex h-2.5 w-2.5 rounded-full bg-blue-600 border border-white dark:border-gray-950">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              </span>
            )}
          </button>

          <AnimatePresence>
            {isNotifOpen && (
              <motion.div
                id="notifications-dropdown-panel"
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 md:w-96 rounded-2xl border border-slate-200/50 bg-white/90 shadow-2xl dark:border-slate-800/40 dark:bg-slate-950/90 backdrop-blur-xl overflow-hidden z-40"
              >
                {/* Header operations */}
                <div className="flex items-center justify-between border-b border-gray-100 px-4.5 py-3.5 dark:border-gray-900">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-gray-800 dark:text-gray-100">
                      Notifications
                    </span>
                    {unreadCount > 0 && (
                      <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-bold text-blue-600 dark:bg-blue-950/50 dark:text-blue-400">
                        {unreadCount} new
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button
                      id="mark-all-notifications-read"
                      onClick={handleMarkAllRead}
                      className="flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-700 hover:underline dark:text-blue-400"
                    >
                      <CheckCheck className="h-3 w-3" />
                      Mark all as read
                    </button>
                  )}
                </div>

                {/* List items */}
                <div className="max-h-72 overflow-y-auto divide-y divide-gray-50 dark:divide-gray-900">
                  {notifications.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-8 text-center" id="empty-notifications">
                      <Bell className="h-8 w-8 text-gray-300 dark:text-gray-700 mb-2" />
                      <p className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                        No notifications
                      </p>
                      <p className="text-[10px] text-gray-400 dark:text-gray-500 max-w-[200px]">
                        We will notify you about system alerts or critical SaaS spikes.
                      </p>
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        id={`notification-item-${notif.id}`}
                        onClick={() => handleMarkAsRead(notif.id)}
                        className={`flex gap-3 p-4 transition-colors duration-150 cursor-pointer ${
                          notif.isRead
                            ? 'bg-transparent hover:bg-gray-50/55 dark:hover:bg-gray-900/30'
                            : 'bg-blue-50/30 hover:bg-blue-50/50 dark:bg-blue-950/10 dark:hover:bg-blue-950/20'
                        }`}
                      >
                        {/* Dot Indicator */}
                        <div className="relative mt-1 flex h-2 w-2 shrink-0 items-center justify-center">
                          <span className={`h-2 w-2 rounded-full ${getNotifColor(notif.type)}`} />
                        </div>

                        {/* Text */}
                        <div className="flex flex-1 flex-col gap-0.5">
                          <div className="flex items-center justify-between">
                            <span className={`text-[12px] font-bold ${
                              notif.isRead ? 'text-gray-700 dark:text-gray-300' : 'text-gray-900 dark:text-white'
                            }`}>
                              {notif.title}
                            </span>
                            <span className="text-[10px] text-gray-400 dark:text-gray-500 font-medium">
                              {notif.time}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed font-normal">
                            {notif.message}
                          </p>
                        </div>

                        {/* Manual Delete */}
                        <button
                          id={`delete-notif-${notif.id}`}
                          onClick={(e) => handleDeleteNotif(notif.id, e)}
                          className="text-gray-400 hover:text-gray-600 dark:text-gray-600 dark:hover:text-gray-400 self-start"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Account Dropdown */}
        <div className="relative" ref={profileRef} id="profile-dropdown-wrapper">
          <button
            id="profile-dropdown-trigger"
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-1.5 focus:outline-none bg-gray-50 hover:bg-gray-100 dark:bg-gray-900 dark:hover:bg-gray-800 rounded-full sm:rounded-2xl p-1 sm:pl-3.5 pr-1.5 transition-colors cursor-pointer"
          >
            <div className="flex flex-col items-start text-left hidden sm:flex pr-1.5 max-w-[120px]">
              <span className="truncate text-xs font-bold text-gray-800 dark:text-gray-200">
                {userName || 'Alex Rivera'}
              </span>
              <span className="truncate text-[10px] text-gray-400 dark:text-gray-500 tracking-wide">
                {userRole || 'Technical Director'}
              </span>
            </div>
            <div className="relative">
              {userAvatar ? (
                <img
                  src={userAvatar}
                  alt={userName || 'User Image'}
                  referrerPolicy="no-referrer"
                  className="h-8.5 w-8.5 rounded-full object-cover border-2 border-white dark:border-gray-900 shadow-sm"
                />
              ) : (
                <div className="h-8.5 w-8.5 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 flex items-center justify-center text-xs font-bold text-white shadow-sm border-2 border-white dark:border-gray-900">
                  {userName ? userName.split(' ').map((n) => n[0]).join('') : 'AR'}
                </div>
              )}
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-gray-400 hidden sm:block" />
          </button>

          <AnimatePresence>
            {isProfileOpen && (
              <motion.div
                id="profile-dropdown-panel"
                initial={{ opacity: 0, y: 15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 15, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-56 rounded-2xl border border-slate-200/50 bg-white/90 p-2 shadow-2xl dark:border-slate-800/40 dark:bg-slate-950/90 backdrop-blur-xl z-40"
              >
                <div className="px-3.5 py-2.5 border-b border-gray-50 dark:border-gray-900">
                  <p className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">
                    Welcome back
                  </p>
                  <p className="text-[11px] text-gray-400 dark:text-gray-600 truncate font-medium mt-0.5">
                    {userName || 'alex.rivera@dashboard.com'}
                  </p>
                </div>

                <div className="mt-1.5 space-y-0.5">
                  <button
                    id="nav-profile-button"
                    onClick={() => {
                      setActiveScreen('profile');
                      setIsProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-900/60 dark:hover:text-white"
                  >
                    <User className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                    My Profile
                  </button>
                  <button
                    id="nav-settings-button"
                    onClick={() => {
                      setActiveScreen('settings');
                      setIsProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-gray-700 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-900/60 dark:hover:text-white"
                  >
                    <Settings className="h-4 w-4 text-gray-400 dark:text-gray-500" />
                    System Settings
                  </button>
                </div>

                <div className="mt-1.5 pt-1.5 border-t border-gray-50 dark:border-gray-900">
                  <button
                    id="nav-signout-button"
                    onClick={() => {
                      alert('Sign-out simulation successful! Session reset.');
                      setIsProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-rose-600 hover:bg-rose-50 hover:text-rose-700 dark:text-rose-400 dark:hover:bg-rose-950/30 dark:hover:text-rose-300"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
