import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, Terminal, HelpCircle, X } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import DashboardHome from './components/DashboardHome';
import ProfileView from './components/ProfileView';
import SettingsView from './components/SettingsView';
import {
  initialStats,
  mockRevenueData,
  mockSalesData,
  mockDistributionData,
  mockActivities,
  mockNotifications,
  defaultProfile,
  defaultSettings,
} from './data/mockData';
import { ScreenType, UserProfile, SystemSettings, NotificationItem } from './types';

export default function App() {
  // Theme state
  const [darkMode, setDarkMode] = useState<boolean>(true); // Defaults to high-end dark mode for premium look

  // Screen selection
  const [activeScreen, setActiveScreen] = useState<ScreenType>('dashboard');

  // Sidebar collapsible state
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [isMobileOpen, setIsMobileOpen] = useState<boolean>(false);

  // Live searchable queries state
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Global editable data structures
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [settings, setSettings] = useState<SystemSettings>(defaultSettings);
  const [notifications, setNotifications] = useState<NotificationItem[]>(mockNotifications);
  const [stats, setStats] = useState(initialStats);

  // Banner states
  const [showWelcomeAlert, setShowWelcomeAlert] = useState<boolean>(true);

  // Sync theme preference state to document class
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Adjust sidebar automatically on medium-sized screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setIsCollapsed(true);
      } else {
        setIsCollapsed(false);
      }
    };
    // Trigger on mount and resize
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'dashboard':
        return (
          <DashboardHome
            stats={stats}
            revenueData={mockRevenueData}
            salesData={mockSalesData}
            distributionData={mockDistributionData}
            activities={mockActivities}
            searchQuery={searchQuery}
          />
        );
      case 'profile':
        return <ProfileView profile={profile} setProfile={setProfile} />;
      case 'settings':
        return (
          <SettingsView
            settings={settings}
            setSettings={setSettings}
            profile={profile}
            setProfile={setProfile}
          />
        );
      default:
        return (
          <div className="flex h-96 items-center justify-center rounded-2xl bg-gray-50 dark:bg-gray-900 border border-transparent dark:border-gray-800">
            <p className="text-gray-400">View Not Found</p>
          </div>
        );
    }
  };

  return (
    <div className="relative min-h-screen bg-slate-50/70 text-slate-800 transition-colors duration-300 dark:bg-slate-950/80 dark:text-slate-100 font-sans antialiased flex overflow-x-hidden" id="dashboard-master-root">
      {/* 1. Frosted ambient glow background items */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" id="frosted-ambient-bg">
        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full bg-blue-500/15 dark:bg-blue-500/8 blur-[100px] animate-float-blob" />
        <div className="absolute top-1/4 -right-20 w-[450px] h-[450px] rounded-full bg-purple-500/15 dark:bg-purple-500/8 blur-[100px] animate-float-blob [animation-delay:4s]" />
        <div className="absolute -bottom-20 left-1/4 w-[600px] h-[600px] rounded-full bg-indigo-500/15 dark:bg-indigo-500/8 blur-[120px] animate-float-blob [animation-delay:8s]" />
      </div>

      {/* 2. Collapsible Sidebar Navigation Panel */}
      <Sidebar
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        isCollapsed={isCollapsed}
        setIsCollapsed={setIsCollapsed}
        isMobileOpen={isMobileOpen}
        setIsMobileOpen={setIsMobileOpen}
        userName={profile.name}
        userRole={profile.role}
      />

      {/* 3. Main Page Content Viewports Area */}
      <div
        id="main-viewport-container"
        className={`flex-1 flex flex-col min-w-0 min-h-screen transition-all duration-305 relative z-10 ${
          isCollapsed ? 'md:pl-[76px]' : 'md:pl-[260px]'
        }`}
      >
        {/* Top Header Navbar */}
        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          notifications={notifications}
          setNotifications={setNotifications}
          activeScreen={activeScreen}
          setActiveScreen={setActiveScreen}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          userName={profile.name}
          userRole={profile.role}
          userAvatar={profile.avatar}
        />

        {/* Inner Scroll Container */}
        <main className="flex-1 p-4 md:p-8 space-y-6 overflow-y-auto max-w-[1600px] w-full mx-auto relative z-10" id="main-content-scroll">
          
          {/* Maintenance Mode Alarm header banner */}
          {settings.maintenanceMode && (
            <motion.div
              id="maintenance-warning-banner"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="flex items-center gap-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 px-5 py-4 text-amber-700 dark:text-amber-400"
            >
              <AlertCircle className="h-5 w-5 shrink-0" />
              <div className="flex-1 text-xs font-bold leading-normal">
                SYSTEM CORRELATION WARNING: Maintenance Safeguard Mode is enabled on the Settings page. Remote developer signups are temporarily frozen.
              </div>
            </motion.div>
          )}

          {/* Quick introductory greeting helper banner */}
          <AnimatePresence>
            {showWelcomeAlert && activeScreen === 'dashboard' && (
              <motion.div
                id="welcome-hint-banner"
                initial={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 p-6 text-white shadow-xl shadow-blue-500/10 overflow-hidden"
              >
                {/* Background lighting accents */}
                <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/5 blur-3xl" />
                <div className="absolute left-1/3 bottom-0 h-28 w-28 rounded-full bg-blue-400/10 blur-2xl" />

                <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
                  <div className="space-y-1.5 max-w-xl">
                    <div className="inline-flex items-center gap-1 bg-white/10 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide uppercase">
                      🚀 Client State Active
                    </div>
                    <h2 className="text-lg md:text-xl font-extrabold tracking-tight">
                      Quick Start: Try editing the administrator profile!
                    </h2>
                    <p className="text-xs text-white/80 leading-relaxed font-medium">
                      Navigate to the <span className="underline font-bold">Profile</span> page to customize your avatar, full name, or job title. Clicking save will dynamically update the navbar user cards across the application. Test toggling maintenance modes inside <span className="underline font-bold">Settings</span> to register real-time alert changes!
                    </p>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      id="btn-settings-cta"
                      onClick={() => setActiveScreen('settings')}
                      className="rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-indigo-700 shadow-sm hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      Configure Keys
                    </button>
                    <button
                      id="close-welcome-banner"
                      onClick={() => setShowWelcomeAlert(false)}
                      className="rounded-xl border border-white/20 bg-white/15 px-3 py-2.5 text-xs font-bold text-white hover:bg-white/20 transition-colors cursor-pointer"
                    >
                      Dismiss
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3. Screen switching with fade-in / slide-up animations */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="min-h-[500px]"
            >
              {renderActiveScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Minimal Footer Credits */}
        <footer
          id="app-footer"
          className="py-4 border-t border-gray-100/60 dark:border-gray-900 bg-white/20 dark:bg-gray-950/20 text-center text-[11px] font-semibold text-gray-400 dark:text-gray-650"
        >
          <span>Dashboard Master © 2026 Admin SaaS Ecosystem. Clean local state persistence.</span>
        </footer>
      </div>
    </div>
  );
}
