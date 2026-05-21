import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import {
  Users,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  TrendingDown,
  Calendar,
  Download,
  Filter,
  RefreshCw,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  UserPlus
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { StatCardProps, RecentActivity, RevenueDataPoint, SalesDataPoint, DistributionDataPoint } from '../types';

interface DashboardHomeProps {
  stats: StatCardProps[];
  revenueData: RevenueDataPoint[];
  salesData: SalesDataPoint[];
  distributionData: DistributionDataPoint[];
  activities: RecentActivity[];
  searchQuery: string;
}

export default function DashboardHome({
  stats,
  revenueData,
  salesData,
  distributionData,
  activities,
  searchQuery,
}: DashboardHomeProps) {
  const [timeframe, setTimeframe] = useState<'month' | 'quarter' | 'year'>('month');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Filter activities based on search query in navbar and local state filter
  const filteredActivities = useMemo(() => {
    return activities.filter((act) => {
      const matchesSearch =
        act.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (act.details && act.details.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (act.amount && act.amount.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesStatus =
        statusFilter === 'all' || act.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [activities, searchQuery, statusFilter]);

  // Total summary of dynamic dashboard stats based on timeframe selection
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => setIsRefreshing(false), 800);
  };

  const getCardIcon = (iconName: string, colorClass: string) => {
    switch (iconName) {
      case 'Users':
        return <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />;
      case 'DollarSign':
        return <DollarSign className="h-5 w-5 text-violet-600 dark:text-violet-400" />;
      case 'ShoppingBag':
        return <ShoppingBag className="h-5 w-5 text-fuchsia-600 dark:text-fuchsia-400" />;
      case 'TrendingUp':
        return <TrendingUp className="h-5 w-5 text-sky-600 dark:text-sky-400" />;
      default:
        return <Users className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-8" id="dashboard-home">
      {/* Page Header section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between" id="dashboard-welcome-header">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 md:text-3xl dark:text-white">
            Dashboard Master Overview
          </h1>
          <p className="text-sm font-medium text-gray-400 dark:text-gray-500 mt-1">
            Real-time operations, SaaS subscription tracking, API health, and business insights.
          </p>
        </div>

        {/* Global Toolbar and Timeframe filters */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto" id="dashboard-toolbar">
          <button
            id="btn-refresh"
            onClick={handleRefresh}
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-gray-100/80 text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:bg-gray-950 dark:border-gray-900 dark:text-gray-400 dark:hover:text-gray-200 cursor-pointer"
            title="Refresh Data"
          >
            <RefreshCw className={`h-4.5 w-4.5 ${isRefreshing ? 'animate-spin text-blue-500' : ''}`} />
          </button>

          <div className="flex rounded-xl bg-gray-100 p-1 dark:bg-gray-900/60" id="timeframe-selector">
            {(['month', 'quarter', 'year'] as const).map((t) => (
              <button
                key={t}
                id={`btn-timeframe-${t}`}
                onClick={() => setTimeframe(t)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition-all ${
                  timeframe === t
                    ? 'bg-white text-gray-900 shadow-sm dark:bg-gray-850 dark:text-white'
                    : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <button
            id="btn-export-reports"
            onClick={() => alert('Download reports triggered! Excel spreadsheet is being generated...')}
            className="hidden sm:flex items-center gap-2 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 px-4 text-xs font-bold text-white shadow-md shadow-blue-500/10 hover:from-blue-700 hover:to-indigo-700 hover:shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* 4 Core metrics Cards grids */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4" id="metrics-grid">
        {stats.map((stat, idx) => {
          const isPositive = stat.isPositive;
          // Scale values simply for interactive timeframe representation
          let displayValue = stat.value;
          if (timeframe === 'quarter') {
            if (typeof stat.value === 'string') {
              displayValue = stat.id === 'revenue' ? '$427,150' : stat.id === 'total-users' ? '73,536' : '11,526';
            }
          } else if (timeframe === 'year') {
            if (typeof stat.value === 'string') {
              displayValue = stat.id === 'revenue' ? '$1,708,608' : stat.id === 'total-users' ? '294,144' : '46,104';
            }
          }

          return (
            <motion.div
              layout
              key={stat.id}
              id={`metric-card-${stat.id}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4, transition: { duration: 0.15 } }}
              className="relative p-6 glass-card-premium"
            >
              {/* Card top banner with icon */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest">
                  {stat.title}
                </span>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 dark:bg-gray-900/60 shadow-[inset_0px_1px_1px_rgba(255,255,255,0.06)]">
                  {getCardIcon(stat.iconName, stat.color)}
                </div>
              </div>

              {/* Core numbers */}
              <div className="mt-4 flex flex-col">
                <span className="text-2xl font-extrabold text-gray-800 dark:text-white tracking-tight font-mono">
                  {displayValue}
                </span>

                {/* Sub info trend */}
                <div className="mt-2.5 flex items-center gap-1.5 text-xs">
                  <span
                    id={`metric-card-change-${stat.id}`}
                    className={`flex items-center gap-0.5 font-bold rounded-full px-2 py-0.5 ${
                      isPositive
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400'
                        : 'bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="h-3 w-3" />
                    ) : (
                      <ArrowDownRight className="h-3 w-3" />
                    )}
                    {stat.change}
                  </span>
                  <span className="text-gray-400 dark:text-gray-500">
                    {stat.timeframe}
                  </span>
                </div>
              </div>

              {/* Minimal gradient bottom border line */}
              <div className={`absolute bottom-0 left-6 right-6 h-0.5 bg-gradient-to-r ${stat.color} opacity-40 rounded-full`} />
            </motion.div>
          );
        })}
      </div>

      {/* Main Charts area container */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3" id="charts-container">
        {/* Dynamic Line chart for revenue over time */}
        <div className="lg:col-span-2 glass-card p-6" id="revenue-chart-card">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                Revenue & Operations Pipeline
              </h2>
              <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">
                Breakdown of Monthly Gross Revenue against Operational Costs.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1.5 text-xs text-blue-500 font-bold">
                <span className="h-2 w-2 rounded-full bg-blue-500" /> Revenue
              </span>
              <span className="flex items-center gap-1.5 text-xs text-purple-500 font-bold ml-2">
                <span className="h-2 w-2 rounded-full bg-purple-500" /> Costs
              </span>
            </div>
          </div>

          <div className="h-80 w-full" id="responsive-revenue-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-gray-900" />
                <XAxis
                  dataKey="month"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dy={10}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dx={-10}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    borderRadius: '12px',
                    border: '1px solid rgba(51, 65, 85, 0.5)',
                    color: '#fff',
                  }}
                  itemStyle={{ fontSize: '11px', color: '#fff' }}
                  labelStyle={{ fontSize: '12px', fontWeight: 'bold', color: '#cbd5e1', marginBottom: '4px' }}
                />
                <Area type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#3b82f6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="expenses" name="Operational Cost ($)" stroke="#a855f7" strokeWidth={2.5} fillOpacity={1} fill="url(#colorExpenses)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories Distribution (Pie Chart) */}
        <div className="glass-card p-6" id="distribution-chart-card">
          <div className="mb-4">
            <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
              Contract Distribution
            </h2>
            <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">
              Breakdown of total billing channels in current quarter.
            </p>
          </div>

          <div className="h-56 relative flex items-center justify-center" id="responsive-distribution-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={distributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={85}
                  paddingAngle={6}
                  dataKey="value"
                >
                  {distributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                  }}
                  itemStyle={{ fontSize: '11px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
            {/* Embedded details label inside pie chart doughnut */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xl font-extrabold text-gray-800 dark:text-white">SaaS</span>
              <span className="text-[10px] uppercase font-bold text-gray-400 dark:text-gray-500">Revenue split</span>
            </div>
          </div>

          {/* Styled Legend with bullet lists */}
          <div className="mt-4.5 space-y-2" id="distribution-elements">
            {distributionData.map((item) => (
              <div key={item.name} className="flex items-center justify-between" id={`legend-item-${item.name.replace(/\s+/g, '-')}`}>
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-[11px] font-semibold text-gray-600 dark:text-gray-400">
                    {item.name}
                  </span>
                </div>
                <span className="text-[11px] font-bold text-gray-800 dark:text-gray-200 font-mono">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sales Bar chart + Sidebar activities widgets */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3" id="sales-activity-container">
        {/* Sales by Day (Bar Chart) */}
        <div className="lg:col-span-1 glass-card p-6" id="sales-barchart-card">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                Weekly Developer Quota
              </h2>
              <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.5">
                New license volume vs targets.
              </p>
            </div>
            <ArrowUpRight className="h-4 w-4 text-emerald-500" />
          </div>

          <div className="h-64" id="responsive-sales-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salesData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" className="dark:stroke-gray-900" />
                <XAxis
                  dataKey="day"
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dy={6}
                />
                <YAxis
                  stroke="#94a3b8"
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                  dx={-6}
                />
                <Tooltip
                  cursor={{ fill: 'rgba(59, 130, 246, 0.04)' }}
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.95)',
                    borderRadius: '12px',
                    border: 'none',
                    color: '#fff',
                  }}
                  itemStyle={{ fontSize: '11px', color: '#fff' }}
                />
                <Bar dataKey="sales" name="Licenses Redeemed" fill="#4f46e5" radius={[4, 4, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent users/orders table list */}
        <div className="lg:col-span-2 glass-card p-6 flex flex-col justify-between" id="recent-activity-card">
          <div>
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:justify-between mb-5">
              <div>
                <h2 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                  Business & Transaction Log
                </h2>
                <p className="text-[11px] font-medium text-gray-400 dark:text-gray-500 mt-0.1">
                  Real-time events containing orders, support, and signups.
                </p>
              </div>

              {/* Local Table Status Filter controls */}
              <div className="flex items-center gap-1.5" id="table-filters-container">
                <Filter className="h-3.5 w-3.5 text-gray-400" />
                <select
                  id="activity-status-select"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-xs font-bold text-gray-600 outline-none transition-colors hover:border-gray-200 dark:border-gray-900 dark:bg-gray-900 dark:text-gray-400 dark:hover:border-gray-800"
                >
                  <option value="all">All Statuses</option>
                  <option value="completed">Completed</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                  <option value="success">Success</option>
                </select>
              </div>
            </div>

            {/* Main Interactive Table list */}
            <div className="overflow-x-auto" id="activity-table-wrapper">
              <table className="w-full text-left text-xs" id="activities-table-element">
                <thead>
                  <tr className="border-b border-gray-50 text-[10px] font-bold uppercase tracking-wider text-gray-400 dark:border-gray-900 dark:text-gray-500">
                    <th className="py-3 px-3">Client / Affiliate</th>
                    <th className="py-3 px-3">Operational Event</th>
                    <th className="py-3 px-3 text-right">Amount</th>
                    <th className="py-3 px-3 text-center">Status</th>
                    <th className="py-3 px-3 text-right">Timeframe</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50 dark:divide-gray-900">
                  {filteredActivities.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-12 text-center text-gray-400 dark:text-gray-500">
                        <div className="flex flex-col items-center justify-center gap-2">
                          <Search className="h-7 w-7 text-gray-300 dark:text-gray-700" />
                          <p className="font-semibold text-xs">No ledger entries match current filters.</p>
                          <p className="text-[10px] text-gray-400 max-w-[280px]">
                            Try adjusting your navigation search query or select another status filter above.
                          </p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredActivities.map((act) => (
                      <tr
                        key={act.id}
                        id={`activity-row-${act.id}`}
                        className="group hover:bg-gray-50/50 dark:hover:bg-gray-900/10 transition-colors duration-150"
                      >
                        {/* 1. Client Details */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-2.5">
                            {act.user.avatar ? (
                              <img
                                src={act.user.avatar}
                                alt={act.user.name}
                                referrerPolicy="no-referrer"
                                className="h-8 w-8 rounded-full border border-gray-100 object-cover dark:border-gray-800"
                              />
                            ) : (
                              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-[10px] font-extrabold text-white">
                                {act.user.initials}
                              </div>
                            )}
                            <div className="flex flex-col">
                              <span className="font-bold text-gray-800 dark:text-gray-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                                {act.user.name}
                              </span>
                              <span className="text-[10px] text-gray-400 dark:text-gray-500">
                                {act.user.email}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* 2. Operations / details */}
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-1.5">
                            {act.type === 'order' && <ShoppingBag className="h-3.5 w-3.5 text-blue-500 shrink-0" />}
                            {act.type === 'user_signup' && <UserPlus className="h-3.5 w-3.5 text-emerald-500 shrink-0" />}
                            {act.type === 'payment_failed' && <AlertCircle className="h-3.5 w-3.5 text-rose-500 shrink-0" />}
                            {act.type === 'support_ticket' && <Clock className="h-3.5 w-3.5 text-amber-500 shrink-0" />}
                            <span className="font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap overflow-hidden max-w-[200px] text-ellipsis">
                              {act.details}
                            </span>
                          </div>
                        </td>

                        {/* 3. Transaction size */}
                        <td className="py-3.5 px-3 text-right font-mono font-bold text-gray-800 dark:text-gray-200">
                          {act.amount || '—'}
                        </td>

                        {/* 4. Core status design */}
                        <td className="py-3.5 px-3">
                          <div className="flex justify-center">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                act.status === 'completed' || act.status === 'success'
                                  ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400'
                                  : act.status === 'pending'
                                  ? 'bg-amber-55/60 text-amber-700 dark:bg-amber-950/20 dark:text-amber-400'
                                  : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                              }`}
                            >
                              {act.status}
                            </span>
                          </div>
                        </td>

                        {/* 5. Relative timeframe */}
                        <td className="py-3.5 px-3 text-right text-gray-400 dark:text-gray-500 font-medium">
                          {act.time}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Footer stats metadata summary */}
          {filteredActivities.length > 0 && (
            <div className="mt-4 pt-4.5 border-t border-gray-50 dark:border-gray-900 flex items-center justify-between text-[11px] font-medium text-gray-400 dark:text-gray-500" id="activity-footer">
              <span>Showing {filteredActivities.length} of {activities.length} total operations log entries</span>
              <button
                id="btn-view-ledger"
                onClick={() => alert('Detailed ledger system is integrated. Custom export download is available.')}
                className="text-blue-500 hover:text-blue-600 font-bold hover:underline"
              >
                View full audit ledger →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
