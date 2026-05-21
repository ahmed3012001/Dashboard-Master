import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  User,
  Mail,
  Building,
  Phone,
  MapPin,
  Check,
  ShieldAlert,
  Save,
  Loader2,
  Camera,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { UserProfile } from '../types';

interface ProfileViewProps {
  profile: UserProfile;
  setProfile: (profile: UserProfile) => void;
}

export default function ProfileView({ profile, setProfile }: ProfileViewProps) {
  // Local form state
  const [formData, setFormData] = useState<UserProfile>({ ...profile });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Preset modular avatars list for interactive switching
  const presetAvatars = [
    { name: 'Alex - Director (Default)', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80' },
    { name: 'Marcus - Engineer', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80' },
    { name: 'Sarah - Design', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80' },
    { name: 'Amélie - Partner', url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80' },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: checked,
    }));
  };

  const handleAvatarSelect = (url: string) => {
    setFormData((prev) => ({
      ...prev,
      avatar: url,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);

    // Simulate high-speed saving transaction
    setTimeout(() => {
      setProfile(formData);
      setIsSaving(false);
      setSaveSuccess(true);
      // Auto-dismiss success notification
      setTimeout(() => setSaveSuccess(false), 4000);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6" id="profile-container-wrapper">
      {/* Header operations */}
      <div className="flex flex-col gap-1" id="profile-header-meta">
        <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl dark:text-white">
          My Administrator Profile
        </h1>
        <p className="text-sm font-medium text-gray-400 dark:text-gray-500">
          Manage corporate credentials, contact methods, bio representation, and avatar visuals.
        </p>
      </div>

      <AnimatePresence>
        {saveSuccess && (
          <motion.div
            id="success-alert-profile"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="flex items-center gap-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-emerald-800 dark:text-emerald-400"
          >
            <Check className="h-5 w-5 shrink-0" />
            <div className="flex-1 text-xs font-bold leading-relaxed">
              Profile updated successfully! Real-time changes are synchronized across navbar credentials and sidebar user metrics.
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

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6 lg:grid-cols-3" id="profile-form-element">
        {/* Left column: Avatar Selector, Identity Summary */}
        <div className="space-y-6 lg:col-span-1" id="profile-left-column">
          {/* Avatar Settings Box */}
          <div className="glass-card p-6" id="avatar-card">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-4 flex items-center gap-2">
              <Camera className="h-4 w-4 text-blue-500" /> Profiler Visuals
            </h2>

            <div className="flex flex-col items-center text-center">
              {/* Main Avatar display */}
              <div className="relative group">
                <div className="h-28 w-28 rounded-full bg-gradient-to-tr from-blue-500 via-indigo-500 to-purple-600 p-0.5 shadow-lg">
                  <img
                    src={formData.avatar}
                    alt={formData.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full rounded-full object-cover border-4 border-white dark:border-gray-950 bg-gray-50"
                  />
                </div>
                {/* Overlay camera tag */}
                <div className="absolute inset-2 flex items-center justify-center rounded-full bg-black/40 text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none duration-150">
                  <Camera className="h-5 w-5" />
                </div>
              </div>

              <h3 className="text-sm font-extrabold text-gray-800 dark:text-gray-200 mt-4 leading-none">
                {formData.name || 'Anonymous User'}
              </h3>
              <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-1.5 uppercase tracking-wider">
                {formData.role || 'System Operator'}
              </p>

              {/* Multi-avatar hot grids Selection */}
              <div className="mt-6 w-full text-left">
                <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-widest block mb-2.5">
                  Select Preset Avatar
                </span>
                <div className="grid grid-cols-4 gap-2.5" id="presets-grid">
                  {presetAvatars.map((av) => (
                    <button
                      key={av.name}
                      type="button"
                      id={`preset-avatar-${av.name.split(' ')[0]}`}
                      onClick={() => handleAvatarSelect(av.url)}
                      className={`relative rounded-xl overflow-hidden h-11 w-11 border-2 transition-all cursor-pointer ${
                        formData.avatar === av.url
                          ? 'border-blue-500 ring-2 ring-blue-500/20 scale-105 shadow-sm'
                          : 'border-transparent hover:scale-105'
                      }`}
                      title={av.name}
                    >
                      <img src={av.url} alt={av.name} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                      {formData.avatar === av.url && (
                        <div className="absolute inset-0 bg-blue-600/30 flex items-center justify-center">
                          <Check className="h-3 w-3 text-white stroke-[3px]" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Direct Input text link box */}
              <div className="mt-4 w-full text-left">
                <label className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500 tracking-wider block mb-1">
                  Custom Image Web Link
                </label>
                <input
                  id="profile-avatar-input"
                  type="text"
                  name="avatar"
                  value={formData.avatar}
                  onChange={handleInputChange}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full text-xs rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-gray-800 outline-none transition-all placeholder:text-gray-400 focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Form Fields Details */}
        <div className="space-y-6 lg:col-span-2" id="profile-right-column">
          {/* Main info inputs form */}
          <div className="glass-card p-6" id="profile-info-card">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-200 mb-5 flex items-center gap-2">
              <User className="h-4 w-4 text-blue-500" /> Basic Account Information
            </h2>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2" id="info-inputs-grid">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Full Operating Name
                </label>
                <input
                  id="profile-name-input"
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Email Address */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Business Email Address
                </label>
                <input
                  id="profile-email-input"
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Technical Role Label */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Corporate Operations Title
                </label>
                <input
                  id="profile-role-input"
                  type="text"
                  name="role"
                  required
                  value={formData.role}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Company affiliation */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Organization / Company
                </label>
                <input
                  id="profile-company-input"
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Mobile Phone communication */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Phone Number
                </label>
                <input
                  id="profile-phone-input"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>

              {/* Geographic location mapping */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                  Geographic Location
                </label>
                <input
                  id="profile-location-input"
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="h-10 rounded-xl border border-gray-100 bg-gray-50/70 px-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950"
                />
              </div>
            </div>

            {/* Biography text segment */}
            <div className="mt-5 flex flex-col gap-1.5">
              <label className="text-xs font-bold text-gray-500 dark:text-gray-400">
                Operating Biography / Description
              </label>
              <textarea
                id="profile-bio-input"
                name="bio"
                rows={4}
                value={formData.bio}
                onChange={handleInputChange}
                className="rounded-xl border border-gray-100 bg-gray-50/70 p-4 text-sm text-gray-800 outline-none transition-all focus:border-blue-500 focus:bg-white dark:border-gray-900 dark:bg-gray-900 dark:text-gray-200 dark:focus:border-blue-600 dark:focus:bg-gray-950 resize-none leading-relaxed"
                placeholder="Write a brief professional summary about your role..."
              />
            </div>
          </div>

          {/* Inline alert and confirmation buttons */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 glass-card p-5" id="profile-controls-bar">
            {/* Context memo */}
            <div className="flex gap-2.5 text-xs text-gray-400 dark:text-gray-500 max-w-md">
              <Info className="h-4.5 w-4.5 text-blue-500 shrink-0 mt-0.5" />
              <span>
                These profile inputs are active client-state configurations. Saving writes immediately to local storage simulation.
              </span>
            </div>

            <button
              id="btn-save-profile"
              type="submit"
              disabled={isSaving}
              className="flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-sm font-bold text-white shadow-md shadow-blue-500/10 hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/20 disabled:opacity-50 transition-all cursor-pointer self-end sm:self-auto"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Saving Updates...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save Profile</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
