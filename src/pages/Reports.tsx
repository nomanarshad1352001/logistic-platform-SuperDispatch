import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Download, Calendar, Filter, TrendingUp,
  Eye, BarChart3, PieChart, LineChart as LineChartIcon,
  Zap, MapPin, DollarSign, Users, Package, Clock
} from 'lucide-react';
import {
  BarChart, Bar, LineChart, Line, PieChart as PieChartComp, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { useTheme } from '../context/ThemeContext';

const reportTypes = [
  { id: 'revenue', name: 'Revenue Report', icon: DollarSign, color: 'from-emerald-500 to-emerald-600' },
  { id: 'orders', name: 'Orders Report', icon: Package, color: 'from-blue-500 to-blue-600' },
  { id: 'drivers', name: 'Driver Performance', icon: Users, color: 'from-purple-500 to-purple-600' },
  { id: 'routes', name: 'Routes Analysis', icon: MapPin, color: 'from-amber-500 to-amber-600' },
  { id: 'timesheet', name: 'Timesheet Report', icon: Clock, color: 'from-cyan-500 to-cyan-600' },
  { id: 'custom', name: 'Custom Report', icon: Zap, color: 'from-violet-500 to-violet-600' },
];

const sampleData = [
  { date: 'Jan 1', revenue: 4200, orders: 24, drivers: 12 },
  { date: 'Jan 8', revenue: 4800, orders: 31, drivers: 15 },
  { date: 'Jan 15', revenue: 5200, orders: 38, drivers: 18 },
  { date: 'Jan 22', revenue: 4900, orders: 29, drivers: 14 },
  { date: 'Jan 29', revenue: 6200, orders: 42, drivers: 20 },
];

const pieData = [
  { name: 'Delivered', value: 65, color: '#10b981' },
  { name: 'In Transit', value: 20, color: '#3b82f6' },
  { name: 'Pending', value: 10, color: '#f59e0b' },
  { name: 'Cancelled', value: 5, color: '#ef4444' },
];

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('revenue');
  const [dateRange, setDateRange] = useState('month');
  const { isDark } = useTheme();

  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const bgColor = isDark ? 'bg-slate-800' : 'bg-white';
  const borderColor = isDark ? 'border-slate-700' : 'border-slate-200';
  const hoverBg = isDark ? 'hover:bg-slate-700' : 'hover:bg-slate-50';

  const selectedReportData = reportTypes.find(r => r.id === selectedReport);

  return (
    <div className={`${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className={`text-3xl font-bold ${textColor} mb-2`}>Reports & Analytics</h1>
          <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Generate and analyze custom reports</p>
        </motion.div>

        {/* Date Range Selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className={`${bgColor} rounded-2xl p-4 shadow-sm border ${borderColor} mb-6 flex flex-wrap items-center gap-4`}
        >
          <Calendar className="w-5 h-5 text-blue-500" />
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className={`px-4 py-2 rounded-lg border ${borderColor} ${bgColor} ${textColor} text-sm font-medium outline-none`}
          >
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="quarter">Last Quarter</option>
            <option value="year">Last Year</option>
            <option value="custom">Custom Range</option>
          </select>
          <div className="ml-auto flex gap-2">
            <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textColor} text-sm font-medium ${hoverBg} transition-colors flex items-center gap-2`}>
              <Filter className="w-4 h-4" /> Filter
            </button>
            <button className={`px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-lg shadow-blue-500/25`}>
              <Download className="w-4 h-4" /> Export
            </button>
          </div>
        </motion.div>

        {/* Report Type Selection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8"
        >
          {reportTypes.map((report, i) => {
            const Icon = report.icon;
            return (
              <motion.button
                key={report.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                onClick={() => setSelectedReport(report.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-4 rounded-xl border-2 text-left transition-all ${
                  selectedReport === report.id
                    ? `border-blue-500 ${isDark ? 'bg-blue-500/10' : 'bg-blue-50'}`
                    : `border-transparent ${bgColor}`
                }`}
              >
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${report.color} flex items-center justify-center text-white mb-2 shadow-lg`}>
                  <Icon className="w-5 h-5" />
                </div>
                <p className={`text-sm font-semibold ${textColor}`}>{report.name}</p>
                <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-1`}>View detailed insights</p>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Report Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedReport}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Report Header */}
            <div className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${selectedReportData?.color} flex items-center justify-center text-white shadow-lg`}>
                    {selectedReportData && <selectedReportData.icon className="w-6 h-6" />}
                  </div>
                  <div>
                    <h2 className={`text-2xl font-bold ${textColor}`}>{selectedReportData?.name}</h2>
                    <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Generated on {new Date().toLocaleDateString()}</p>
                  </div>
                </div>
                <button className={`px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 flex items-center gap-2 shadow-lg shadow-blue-500/25`}>
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Line Chart */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
              >
                <h3 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                  <LineChartIcon className="w-5 h-5 text-blue-500" /> Trend Analysis
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={sampleData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#475569' : '#e2e8f0'} />
                    <XAxis dataKey="date" stroke={isDark ? '#94a3b8' : '#94a3b8'} />
                    <YAxis stroke={isDark ? '#94a3b8' : '#94a3b8'} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: `1px solid ${isDark ? '#475569' : '#e2e8f0'}`, backgroundColor: isDark ? '#1e293b' : '#fff' }} />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Pie Chart */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 }}
                className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
              >
                <h3 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                  <BarChart3 className="w-5 h-5 text-emerald-500" /> Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChartComp>
                    <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={3} dataKey="value">
                      {pieData.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: `1px solid ${isDark ? '#475569' : '#e2e8f0'}`, backgroundColor: isDark ? '#1e293b' : '#fff' }} />
                  </PieChartComp>
                </ResponsiveContainer>
              </motion.div>
            </div>

            {/* Bar Chart */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h3 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                <TrendingUp className="w-5 h-5 text-amber-500" /> Performance Comparison
              </h3>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={sampleData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#475569' : '#e2e8f0'} />
                  <XAxis dataKey="date" stroke={isDark ? '#94a3b8' : '#94a3b8'} />
                  <YAxis stroke={isDark ? '#94a3b8' : '#94a3b8'} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: `1px solid ${isDark ? '#475569' : '#e2e8f0'}`, backgroundColor: isDark ? '#1e293b' : '#fff' }} />
                  <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                  <Bar dataKey="drivers" fill="#10b981" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Summary Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Total Revenue', value: '$24,800', change: '+12.5%', icon: DollarSign },
                { label: 'Total Orders', value: '164', change: '+8.2%', icon: Package },
                { label: 'Active Drivers', value: '79', change: '+3.4%', icon: Users },
                { label: 'Avg Delivery Time', value: '3.2 days', change: '-0.3d', icon: Clock },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 + 0.05 * i }}
                    className={`${bgColor} rounded-xl p-4 shadow-sm border ${borderColor}`}
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
                        <p className={`text-2xl font-bold ${textColor} mt-1`}>{stat.value}</p>
                      </div>
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-blue-500" />
                      </div>
                    </div>
                    <p className="text-xs text-emerald-600 font-semibold mt-2">{stat.change} vs last period</p>
                  </motion.div>
                );
              })}
            </div>

            {/* Data Table */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`${bgColor} rounded-2xl shadow-sm border ${borderColor} overflow-hidden`}
            >
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h3 className={`text-lg font-bold ${textColor} flex items-center gap-2`}>
                  <FileText className="w-5 h-5 text-blue-500" /> Detailed Data
                </h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className={`${isDark ? 'bg-slate-700/50' : 'bg-slate-50/80'}`}>
                    <tr>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Date</th>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Revenue</th>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Orders</th>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Drivers</th>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Avg Value</th>
                      <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sampleData.map((row, i) => (
                      <tr key={i} className={`border-b ${borderColor} ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-slate-50'} transition-colors`}>
                        <td className={`px-6 py-3 text-sm font-medium ${textColor}`}>{row.date}</td>
                        <td className={`px-6 py-3 text-sm font-bold text-emerald-600`}>${row.revenue}</td>
                        <td className={`px-6 py-3 text-sm ${textColor}`}>{row.orders}</td>
                        <td className={`px-6 py-3 text-sm ${textColor}`}>{row.drivers}</td>
                        <td className={`px-6 py-3 text-sm ${textColor}`}>${Math.round(row.revenue / row.orders)}</td>
                        <td className={`px-6 py-3 text-sm`}>
                          <button className={`text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1`}>
                            <Eye className="w-4 h-4" /> View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
