import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Settings,
  Shield,
  Key,
  Globe,
  Plus,
  Trash2,
  Copy,
  Check,
  Save,
  Loader2,
  AlertTriangle,
  Info,
  ToggleLeft,
  ToggleRight,
  Database,
  Sliders,
  Server
} from 'lucide-react';
import { SystemSettings, UserProfile } from '../types';

interface SettingsViewProps {
  settings: SystemSettings;
  setSettings: (settings: SystemSettings) => void;
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

export default function SettingsView({
  settings,
  setSettings,
  profile,
  setProfile,
}: SettingsViewProps) {
  // Local settings state
  const [localSettings, setLocalSettings] = useState<SystemSettings>({ ...settings });
  const [localProfile, setLocalProfile] = useState<UserProfile>({ ...profile });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Dynamic API tokens list simulation
  const [apiKeys, setApiKeys] = useState<Array<{ id: string; name: string; token: string; created: string }>>([
    { id: 'key-1', name: 'Global Production API Key', token: 'dm_live_fbdf6f78a2e38be0d421721cc098e', created: '2026-02-14' },
    { id: 'key-2', name: 'Dev Sandbox Token', token: 'dm_test_95ccd130aa471dfef5a2e30bf3a3e', created: '2026-05-10' },
  ]);
  const [newTokenName, setNewTokenName] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLocalSettings((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSettingsToggle = (fieldName: keyof SystemSettings) => {
    setLocalSettings((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName] as any,
    }));
  };

  const handleProfileToggle = (fieldName: keyof UserProfile) => {
    setLocalProfile((prev) => ({
      ...prev,
      [fieldName]: !prev[fieldName],
    }));
  };

  // Generate a random high-fidelity live SDK token
  const handleGenerateKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTokenName.trim()) return;

    const randomHash = Array.from({ length: 28 }, () =>
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
    const newToken = {
      id: `key-${Date.now()}`,
      name: newTokenName,
      token: `dm_live_${randomHash}`,
      created: new Date().toISOString().split('T')[0],
    };

    setApiKeys((prev) => [newToken, ...prev]);
    setNewTokenName('');
  };

  const handleDeleteKey = (id: string) => {
    setApiKeys((prev) => prev.filter((k) => k.id !== id));
  };

  const handleCopyKey = (token: string, id: string) => {
    navigator.clipboard.writeText(token);
    setCopiedKey(id);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // Simulate high-fidelity saving animation
    setTimeout(() => {
      setSettings(localSettings);
      setProfile({
        ...profile,
        twoFactorEnabled: localProfile.twoFactorEnabled,
        marketingEmails: localProfile.marketingEmails,
        securityAlerts: localProfile.securityAlerts,
      });
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 4000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" id="settings-container-wrapper">
      {/* Settings Header */}
      <div className="flex flex-col gap-1" id="settings-header-meta">
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl dark:text-white">
          System Preferences
        </h1>
        <p className="text-sm font-medium text-gray-400 dark:text-gray-500">
          Configure currency mappings, toggle developer APIs, set maintenance triggers, and manage client keys.
        </p>
      </div>

      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            id="success-alert-settings"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="flex items-center gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-800 dark:text-emerald-400"
          >
            <Check className="h-5 w-5 shrink-0" />
            <div className="flex-1 text-xs font-bold leading-relaxed">
              System credentials updated successfully! Changes saved to active runtime memory.
            </div>
            <button
              onClick={() => setSaveSuccess(false)}
              className="text-xs font-bold text-emerald-600 hover:text-emerald-800 dark:text-emerald-300"
            >
              Dismiss
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3" id="settings-layout-grids">
        {/* Left column: Quick Configuration Navigation & API Keys */}
        <div className="lg:col-span-2 space-y-6" id="settings-left-side">
          {/* General configurations */}
          <div className="glass-card p-6" id="card-general-settings">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-5 flex items-center gap-2">
              <Sliders className="h-4.5 w-4.5 text-blue-500" /> General Administration Parameters
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2" id="general-settings-inputs-grid">
              {/* Product System Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Global Workspace Label
                </label>
                <input
                  id="settings-systemname-input"
                  type="text"
                  name="systemName"
                  value={localSettings.systemName}
                  onChange={handleSettingsChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Currency Selector */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Metric Billing Currency
                </label>
                <select
                  id="settings-currency-select"
                  name="currency"
                  value={localSettings.currency}
                  onChange={handleSettingsChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                >
                  <option value="USD">USD ($) United States Dollar</option>
                  <option value="EUR">EUR (€) European Euro</option>
                  <option value="GBP">GBP (£) Great British Pound</option>
                  <option value="JPY">JPY (¥) Japanese Yen</option>
                </select>
              </div>

              {/* Server Timezone Mapping */}
              <div className="flex flex-col gap-1.5 md:col-span-2">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Business Operations Timezone
                </label>
                <select
                  id="settings-timezone-select"
                  name="timezone"
                  value={localSettings.timezone}
                  onChange={handleSettingsChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                >
                  <option value="America/Los_Angeles">Pacific Standard Time (PST) - UTC-08</option>
                  <option value="America/New_York">Eastern Standard Time (EST) - UTC-05</option>
                  <option value="Europe/London">Greenwich Mean Time (GMT) - UTC+00</option>
                  <option value="Asia/Tokyo">Japan Standard Time (JST) - UTC+09</option>
                </select>
              </div>
            </div>

            {/* Custom Switches triggers row */}
            <div className="mt-6 space-y-4 border-t border-gray-50 pt-5 dark:border-gray-900" id="general-settings-switches">
              {/* API Access Switch */}
              <div className="flex items-center justify-between" id="switch-wrapper-apiAccess">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                    Enable External API Gateways
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    Allow connected microservices to authenticate using secure tokens.
                  </span>
                </div>
                <button
                  type="button"
                  id="toggle-settings-apiAccess"
                  onClick={() => handleSettingsToggle('apiAccess')}
                  className="relative h-6 w-11 rounded-full bg-gray-100 transition-colors duration-200 py-0.5 outline-none focus:outline-none cursor-pointer dark:bg-gray-800"
                  style={{
                    backgroundColor: localSettings.apiAccess ? '#3b82f6' : undefined,
                  }}
                >
                  <div
                    className="h-5 w-5 rounded-full bg-white shadow-md transition-all duration-200 translate-x-0.5"
                    style={{
                      transform: localSettings.apiAccess ? 'translateX(20px)' : 'translateX(2px)',
                    }}
                  />
                </button>
              </div>

              {/* Maintenance Mode Switch */}
              <div className="flex items-center justify-between" id="switch-wrapper-maintenance">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-200 inline-flex items-center gap-1.5">
                    System Maintenance Safeguard
                    {localSettings.maintenanceMode && (
                      <span className="rounded bg-amber-50 px-1 py-0.5 text-[8px] font-bold text-amber-600 dark:bg-amber-950/40">
                        Active Alert
                      </span>
                    )}
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    Locks customer signups and triggers operational outage page headers globally.
                  </span>
                </div>
                <button
                  type="button"
                  id="toggle-settings-maintenanceMode"
                  onClick={() => handleSettingsToggle('maintenanceMode')}
                  className="relative h-6 w-11 rounded-full bg-gray-100 transition-colors duration-200 py-0.5 outline-none focus:outline-none cursor-pointer dark:bg-gray-800"
                  style={{
                    backgroundColor: localSettings.maintenanceMode ? '#f59e0b' : undefined,
                  }}
                >
                  <div
                    className="h-5 w-5 rounded-full bg-white shadow-md transition-all duration-200"
                    style={{
                      transform: localSettings.maintenanceMode ? 'translateX(20px)' : 'translateX(2px)',
                    }}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Secure API Tokens Generator widget */}
          <div className="glass-card p-6" id="settings-token-generator-widget">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-2 flex items-center gap-2">
              <Key className="h-4.5 w-4.5 text-blue-500" /> Developer Client Tokens
            </h2>
            <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mb-5 leading-normal">
              Generate secure client credentials to ingest telemetry logs, manage users, or export billing data.
            </p>

            {/* Quick Generator Input form */}
            <form onSubmit={handleGenerateKey} className="flex gap-2.5 mb-5" id="api-key-form">
              <input
                id="settings-key-name-input"
                type="text"
                required
                value={newTokenName}
                onChange={(e) => setNewTokenName(e.target.value)}
                placeholder="Give your SDK key a descriptive name (e.g. Jenkins Webhook)..."
                className="flex-1 h-9 rounded-xl border border-gray-100 bg-gray-50/70 px-3 text-xs text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
              />
              <button
                id="btn-generate-api-key"
                type="submit"
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-gray-900 px-4 text-xs font-bold text-white hover:bg-gray-800 transition-colors cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-700"
              >
                <Plus className="h-4 w-4" />
                <span>Issue Key</span>
              </button>
            </form>

            {/* Keys mapping table */}
            <div className="space-y-3" id="api-keys-list">
              {apiKeys.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-6 text-center text-gray-400 dark:text-gray-500" id="empty-keys">
                  <Database className="h-7 w-7 text-gray-300 dark:text-gray-700 mb-1" />
                  <p className="text-xs font-semibold">No active access tokens found</p>
                  <p className="text-[9px]">Add a label above to authenticate automated scripts.</p>
                </div>
              ) : (
                apiKeys.map((key) => (
                  <div
                    key={key.id}
                    id={`api-key-${key.id}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-xl border border-gray-50 bg-gray-50/30 dark:border-gray-900 dark:bg-gray-900/10"
                  >
                    <div className="flex flex-col gap-1 overflow-hidden">
                      <span className="text-xs font-bold text-gray-800 dark:text-gray-200 truncate">
                        {key.name}
                      </span>
                      {/* Obfuscated Token layout */}
                      <span className="text-[10px] font-mono text-gray-400 dark:text-gray-500 tracking-wider truncate">
                        {key.token}
                      </span>
                      <span className="text-[9px] text-gray-400 dark:text-gray-600 select-none">
                        Issued on {key.created}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0" id={`key-actions-${key.id}`}>
                      {/* Copy Token Button */}
                      <button
                        id={`btn-copy-key-${key.id}`}
                        onClick={() => handleCopyKey(key.token, key.id)}
                        className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-gray-100 bg-white text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:border-gray-800 dark:bg-gray-950 dark:text-gray-400 dark:hover:bg-gray-900 cursor-pointer"
                        title="Copy API Token Key"
                      >
                        {copiedKey === key.id ? (
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>

                      {/* Delete Token Button */}
                      <button
                        id={`btn-delete-key-${key.id}`}
                        onClick={() => handleDeleteKey(key.id)}
                        className="flex h-7.5 w-7.5 items-center justify-center rounded-lg border border-transparent bg-transparent text-gray-400 hover:text-rose-600 hover:bg-rose-50/50 dark:hover:text-rose-400 dark:hover:bg-rose-950/20 cursor-pointer"
                        title="Revoke and Delete Access Token"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right column: Notification Subscriptions & Security Controls */}
        <div className="space-y-6 lg:col-span-1" id="settings-right-side">
          {/* Admin Email Notifications checklist */}
          <div className="glass-card p-6" id="card-settings-sub">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-5 flex items-center gap-2">
              <Globe className="h-4.5 w-4.5 text-blue-500" /> Dispatch Subscriptions
            </h2>

            <div className="space-y-4" id="subscription-settings-checkboxes">
              {/* Marketing Updates */}
              <div className="flex items-start gap-3" id="checkbox-wrapper-marketingNotify">
                <input
                  id="settings-marketing-checkbox"
                  type="checkbox"
                  checked={localProfile.marketingEmails}
                  onChange={() => handleProfileToggle('marketingEmails')}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-900 mt-1 cursor-pointer"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    SaaS Operations Reports
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 leading-normal">
                    Receive aggregated weekly customer conversions and operations growth files.
                  </span>
                </div>
              </div>

              {/* Security alerts */}
              <div className="flex items-start gap-3" id="checkbox-wrapper-securityAlerts">
                <input
                  id="settings-securityalerts-checkbox"
                  type="checkbox"
                  checked={localProfile.securityAlerts}
                  onChange={() => handleProfileToggle('securityAlerts')}
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-800 dark:bg-gray-900 mt-1 cursor-pointer"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
                    SaaS Security Telemetry
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5 leading-normal">
                    Get real-time warning dispatches about rate limits, key revocations, or unauthorized access.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* SaaS Infrastructure Security Safeguards */}
          <div className="glass-card p-6" id="card-settings-security bg">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Shield className="h-4.5 w-4.5 text-blue-500" /> Server Hardening
            </h2>

            <div className="space-y-5" id="security-safeguard-elements">
              <div className="flex items-center justify-between" id="switch-wrapper-2fa">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-gray-800 dark:text-gray-200">
                    Force 2-Factor Auth (2FA)
                  </span>
                  <span className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">
                    Requires auth coordinates for administrative actions.
                  </span>
                </div>
                <button
                  type="button"
                  id="toggle-settings-2fa"
                  onClick={() => handleProfileToggle('twoFactorEnabled')}
                  className="relative h-6 w-11 rounded-full bg-gray-100 transition-colors duration-200 py-0.5 outline-none focus:outline-none cursor-pointer dark:bg-gray-800"
                  style={{
                    backgroundColor: localProfile.twoFactorEnabled ? '#3b82f6' : undefined,
                  }}
                >
                  <div
                    className="h-5 w-5 rounded-full bg-white shadow-md transition-all duration-200"
                    style={{
                      transform: localProfile.twoFactorEnabled ? 'translateX(20px)' : 'translateX(2px)',
                    }}
                  />
                </button>
              </div>

              {/* Warnings and server info indicators */}
              <div className="rounded-xl bg-orange-50/60 p-4 border border-orange-500/10 dark:bg-orange-950/20" id="security-warning-box">
                <div className="flex gap-2 text-amber-800 dark:text-amber-500">
                  <AlertTriangle className="h-4.5 w-4.5 shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-bold font-mono">Telemetry Lockout active</span>
                    <p className="text-[10px] leading-relaxed text-gray-500 dark:text-gray-400 font-medium font-sans">
                      Your local developer environment is connected to the master Cloud Run runtime. Be careful when updating regional parameters or revoking active global credentials.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Footer save controls block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 glass-card p-5" id="settings-footer-controls-bar">
        {/* Memo context banner */}
        <div className="flex gap-2 text-xs text-gray-400 dark:text-gray-500 max-w-lg">
          <Info className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
          <span>
            Saving writes preferences to client-state memory. Be careful as maintenance triggers can impact live diagnostic visualizations for all mock components.
          </span>
        </div>

        <button
          id="btn-save-settings"
          onClick={handleSaveSettings}
          disabled={isSaving}
          className="flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-md shadow-blue-500/10 hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/20 disabled:opacity-50 transition-all cursor-pointer self-end sm:self-auto"
        >
          {isSaving ? (
            <>
              <Loader2 className="h-4.5 w-4.5 animate-spin" />
              <span>Saving Admin State...</span>
            </>
          ) : (
            <>
              <Save className="h-4.5 w-4.5" />
              <span>Save System Settings</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
