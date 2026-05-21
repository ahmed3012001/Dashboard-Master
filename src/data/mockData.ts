import {
  StatCardProps,
  RecentActivity,
  NotificationItem,
  UserProfile,
  SystemSettings,
  RevenueDataPoint,
  SalesDataPoint,
  DistributionDataPoint,
} from '../types';

export const initialStats: StatCardProps[] = [
  {
    id: 'total-users',
    title: 'Total Users',
    value: '24,512',
    change: '+12.4%',
    isPositive: true,
    timeframe: 'vs last month',
    iconName: 'Users',
    color: 'from-blue-500 to-indigo-600',
  },
  {
    id: 'revenue',
    title: 'Total Revenue',
    value: '$142,384',
    change: '+18.2%',
    isPositive: true,
    timeframe: 'vs last month',
    iconName: 'DollarSign',
    color: 'from-violet-500 to-purple-600',
  },
  {
    id: 'orders',
    title: 'Active Orders',
    value: '3,842',
    change: '-2.4%',
    isPositive: false,
    timeframe: 'vs last month',
    iconName: 'ShoppingBag',
    color: 'from-fuchsia-500 to-pink-600',
  },
  {
    id: 'growth',
    title: 'SaaS Growth Rate',
    value: '28.4%',
    change: '+4.1%',
    isPositive: true,
    timeframe: 'vs last quarter',
    iconName: 'TrendingUp',
    color: 'from-sky-500 to-blue-600',
  },
];

export const mockRevenueData: RevenueDataPoint[] = [
  { month: 'Jan', revenue: 18400, expenses: 12100, profit: 6300 },
  { month: 'Feb', revenue: 22100, expenses: 13500, profit: 8600 },
  { month: 'Mar', revenue: 21500, expenses: 14200, profit: 7300 },
  { month: 'Apr', revenue: 28900, expenses: 16800, profit: 12100 },
  { month: 'May', revenue: 32400, expenses: 18200, profit: 14200 },
  { month: 'Jun', revenue: 38200, expenses: 19500, profit: 18700 },
  { month: 'Jul', revenue: 36100, expenses: 18900, profit: 17200 },
  { month: 'Aug', revenue: 41200, expenses: 21000, profit: 20200 },
  { month: 'Sep', revenue: 45800, expenses: 23100, profit: 22700 },
  { month: 'Oct', revenue: 48900, expenses: 24500, profit: 24400 },
  { month: 'Nov', revenue: 54100, expenses: 26800, profit: 27300 },
  { month: 'Dec', revenue: 62400, expenses: 29800, profit: 32600 },
];

export const mockSalesData: SalesDataPoint[] = [
  { day: 'Mon', sales: 120, target: 100 },
  { day: 'Tue', sales: 150, target: 100 },
  { day: 'Wed', sales: 180, target: 110 },
  { day: 'Thu', sales: 140, target: 110 },
  { day: 'Fri', sales: 220, target: 120 },
  { day: 'Sat', sales: 280, target: 130 },
  { day: 'Sun', sales: 240, target: 120 },
];

export const mockDistributionData: DistributionDataPoint[] = [
  { name: 'Enterprise SaaS', value: 45, color: '#3b82f6' }, // Blue
  { name: 'Developer Credits', value: 25, color: '#8b5cf6' }, // Purple
  { name: 'Consulting API', value: 18, color: '#ec4899' }, // Pink
  { name: 'Marketplace Add-ons', value: 12, color: '#0ea5e9' }, // Sky
];

export const mockActivities: RecentActivity[] = [
  {
    id: 'act-1',
    user: {
      name: 'Sarah Jenkins',
      email: 'sarah.j@acme.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      initials: 'SJ',
    },
    type: 'order',
    amount: '$2,450.00',
    status: 'completed',
    time: '4 mins ago',
    details: 'Upgraded to Professional Plan (Annual)',
  },
  {
    id: 'act-2',
    user: {
      name: 'Marcus Chen',
      email: 'm.chen@devflow.io',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      initials: 'MC',
    },
    type: 'user_signup',
    status: 'success',
    time: '23 mins ago',
    details: 'Completed developer verification process',
  },
  {
    id: 'act-3',
    user: {
      name: 'Olivia Sterling',
      email: 'o.sterling@designhouse.co',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      initials: 'OS',
    },
    type: 'order',
    amount: '$890.00',
    status: 'completed',
    time: '1 hour ago',
    details: 'Purchased 5 API Developer Licenses',
  },
  {
    id: 'act-4',
    user: {
      name: 'David Beck',
      email: 'd.beck@redstart.com',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      initials: 'DB',
    },
    type: 'payment_failed',
    amount: '$120.00',
    status: 'failed',
    time: '3 hours ago',
    details: 'Subscription renewal payment declined (Amex ...4002)',
  },
  {
    id: 'act-5',
    user: {
      name: 'Amélie Laurent',
      email: 'amelie@laurent.fr',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      initials: 'AL',
    },
    type: 'support_ticket',
    status: 'pending',
    time: '5 hours ago',
    details: 'Opened high-priority ticket: rate-limit questions (API v3)',
  },
  {
    id: 'act-6',
    user: {
      name: 'Robert Vance',
      email: 'bob@vancefrigeration.com',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80',
      initials: 'RV',
    },
    type: 'order',
    amount: '$4,100.00',
    status: 'completed',
    time: '1 day ago',
    details: 'Custom enterprise integration addon deployed',
  },
];

export const mockNotifications: NotificationItem[] = [
  {
    id: 'notif-1',
    title: 'High Volume Request Alert',
    message: 'Your production API v3 endpoint experienced a 120% spike in request traffic.',
    time: '10m ago',
    isRead: false,
    type: 'warning',
  },
  {
    id: 'notif-2',
    title: 'New Enterprise License',
    message: 'Acme Corp upgraded to 50 active seats on the Ultimate Subscription plan.',
    time: '1h ago',
    isRead: false,
    type: 'success',
  },
  {
    id: 'notif-3',
    title: 'Monthly Analytics Ready',
    message: 'Your compiled CSV operations and revenue breakout reports are ready to download.',
    time: '5h ago',
    isRead: true,
    type: 'info',
  },
  {
    id: 'notif-4',
    title: 'Database Backup Complete',
    message: 'Database automated snapshot was successfully saved to secure storage.',
    time: '1d ago',
    isRead: true,
    type: 'success',
  },
];

export const defaultProfile: UserProfile = {
  name: 'Alex Rivera',
  email: 'alex.rivera@dashboardmaster.com',
  role: 'Chief Technical Director',
  company: 'Dashboard Master Tech',
  phone: '+1 (555) 019-2834',
  location: 'San Francisco, CA',
  bio: 'SaaS Builder, technical UI/UX designer, and team lead. Passionate about extremely fast page responses, smooth animations, and clean visual typography designs.',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80',
  twoFactorEnabled: true,
  marketingEmails: false,
  securityAlerts: true,
};

export const defaultSettings: SystemSettings = {
  systemName: 'Dashboard Master',
  currency: 'USD',
  timezone: 'America/Los_Angeles',
  maintenanceMode: false,
  apiAccess: true,
  themePreference: 'dark',
};
