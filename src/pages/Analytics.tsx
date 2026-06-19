import { motion } from 'framer-motion';
import {
  TrendingUp, Package, Truck, MapPin, Star,
  ArrowUpRight, Route, Clock, Target
} from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import Header from '../components/Header';
import { revenueData, orderStatusData, topRoutes } from '../data/dummyData';

const deliveryTimeData = [
  { month: 'Jul', avgDays: 4.2 },
  { month: 'Aug', avgDays: 3.8 },
  { month: 'Sep', avgDays: 3.5 },
  { month: 'Oct', avgDays: 3.4 },
  { month: 'Nov', avgDays: 3.3 },
  { month: 'Dec', avgDays: 3.2 },
];

const customerSatisfaction = [
  { month: 'Jul', score: 4.3 },
  { month: 'Aug', score: 4.4 },
  { month: 'Sep', score: 4.5 },
  { month: 'Oct', score: 4.6 },
  { month: 'Nov', score: 4.7 },
  { month: 'Dec', score: 4.8 },
];

const driverPerformance = [
  { name: 'Marcus R.', deliveries: 62, rating: 4.9, onTime: 98 },
  { name: 'Carlos M.', deliveries: 58, rating: 4.7, onTime: 95 },
  { name: 'Lisa C.', deliveries: 47, rating: 4.9, onTime: 99 },
  { name: 'James T.', deliveries: 44, rating: 4.8, onTime: 96 },
  { name: 'Elena V.', deliveries: 38, rating: 5.0, onTime: 100 },
];

export default function Analytics() {
  return (
    <div>
      <Header title="Analytics & Reports" subtitle="Comprehensive business intelligence and KPIs" />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {[
          { label: 'Revenue Growth', value: '+23.1%', icon: TrendingUp, color: 'from-emerald-500 to-emerald-600' },
          { label: 'On-Time Rate', value: '96.8%', icon: Target, color: 'from-blue-500 to-blue-600' },
          { label: 'Avg Delivery', value: '3.2 days', icon: Clock, color: 'from-amber-500 to-amber-600' },
          { label: 'Customer Score', value: '4.8/5', icon: Star, color: 'from-purple-500 to-purple-600' },
          { label: 'Fleet Usage', value: '87%', icon: Truck, color: 'from-cyan-500 to-cyan-600' },
        ].map((kpi, i) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.06 * i }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 hover:shadow-lg transition-all"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center shadow-lg mb-3`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <p className="text-xl font-bold text-slate-900">{kpi.value}</p>
              <p className="text-xs text-slate-500 mt-0.5">{kpi.label}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Revenue Trend</h3>
          <p className="text-sm text-slate-500 mb-6">Monthly revenue performance</p>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fill="url(#gradRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Order Status Distribution</h3>
          <p className="text-sm text-slate-500 mb-4">Current order breakdown</p>
          <div className="flex items-center">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={orderStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                  {orderStatusData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2.5 flex-1">
              {orderStatusData.map(s => (
                <div key={s.name} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-sm text-slate-600 flex-1">{s.name}</span>
                  <span className="text-sm font-bold text-slate-900">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Delivery Time</h3>
          <p className="text-sm text-slate-500 mb-6">Average days to deliver</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={deliveryTimeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[2, 5]} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              <Line type="monotone" dataKey="avgDays" stroke="#f59e0b" strokeWidth={2.5} dot={{ fill: '#f59e0b', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Customer Satisfaction</h3>
          <p className="text-sm text-slate-500 mb-6">Average rating over time</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={customerSatisfaction}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} domain={[4, 5]} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              <Line type="monotone" dataKey="score" stroke="#8b5cf6" strokeWidth={2.5} dot={{ fill: '#8b5cf6', r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Orders Volume</h3>
          <p className="text-sm text-slate-500 mb-6">Monthly order count</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
              <Bar dataKey="orders" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Routes */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Route className="w-5 h-5 text-blue-600" /> Top Routes
          </h3>
          <div className="space-y-3">
            {topRoutes.map((route, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 + 0.05 * i }}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 hover:bg-blue-50/50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-sm">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5 text-sm font-medium text-slate-900">
                    <MapPin className="w-3.5 h-3.5 text-emerald-500" /> {route.from}
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 rotate-45" />
                    <MapPin className="w-3.5 h-3.5 text-red-500" /> {route.to}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{route.count} orders</p>
                  <p className="text-xs text-slate-500">Avg ${route.avgPrice}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Driver Performance */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Truck className="w-5 h-5 text-emerald-600" /> Driver Performance
          </h3>
          <div className="space-y-3">
            {driverPerformance.map((driver, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.75 + 0.05 * i }}
                className="flex items-center gap-4 p-3 rounded-xl bg-slate-50"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xs">
                  {driver.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-900">{driver.name}</p>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Package className="w-3 h-3" /> {driver.deliveries}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Star className="w-3 h-3 text-amber-400 fill-amber-400" /> {driver.rating}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-bold ${driver.onTime >= 98 ? 'text-emerald-600' : 'text-amber-600'}`}>{driver.onTime}%</p>
                  <p className="text-xs text-slate-400">on-time</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
