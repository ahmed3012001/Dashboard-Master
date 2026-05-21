export type ScreenType = 'dashboard' | 'profile' | 'settings';

export interface StatCardProps {
  id: string;
  title: string;
  value: string | number;
  change: string;
  isPositive: boolean;
  timeframe: string;
  iconName: string;
  color: string;
}

export interface RecentActivity {
  id: string;
  user: {
    name: string;
    email: string;
    avatar?: string;
    initials: string;
  };
  type: 'order' | 'user_signup' | 'payment_failed' | 'support_ticket';
  amount?: string;
  status: 'completed' | 'pending' | 'failed' | 'success';
  time: string;
  details: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  isRead: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface UserProfile {
  name: string;
  email: string;
  role: string;
  company: string;
  phone: string;
  location: string;
  bio: string;
  avatar: string;
  twoFactorEnabled: boolean;
  marketingEmails: boolean;
  securityAlerts: boolean;
}

export interface SystemSettings {
  systemName: string;
  currency: string;
  timezone: string;
  maintenanceMode: boolean;
  apiAccess: boolean;
  themePreference: 'light' | 'dark' | 'system';
}

export interface RevenueDataPoint {
  month: string;
  revenue: number;
  expenses: number;
  profit: number;
}

export interface SalesDataPoint {
  day: string;
  sales: number;
  target: number;
}

export interface DistributionDataPoint {
  name: string;
  value: number;
  color: string;
}
