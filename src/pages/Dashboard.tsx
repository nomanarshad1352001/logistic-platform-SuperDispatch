import { motion } from 'framer-motion';
import {
  Package, Truck, DollarSign, TrendingUp, ArrowUpRight,
  ArrowDownRight, Clock, CheckCircle2, MapPin, AlertTriangle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import { orders, drivers, revenueData, notifications } from '../data/dummyData';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.4 } }
};

const stats = [
  { label: 'Total Orders', value: '214', change: '+12.5%', up: true, icon: Package, color: 'from-blue-500 to-blue-600', shadow: 'shadow-blue-500/20' },
  { label: 'Active Drivers', value: '18', change: '+3', up: true, icon: Truck, color: 'from-emerald-500 to-emerald-600', shadow: 'shadow-emerald-500/20' },
  { label: 'Revenue', value: '$68,420', change: '+23.1%', up: true, icon: DollarSign, color: 'from-violet-500 to-violet-600', shadow: 'shadow-violet-500/20' },
  { label: 'Avg Delivery Time', value: '3.2 days', change: '-0.5d', up: true, icon: Clock, color: 'from-amber-500 to-amber-600', shadow: 'shadow-amber-500/20' },
];

export default function Dashboard({ onNavigate }: { onNavigate: (page: string) => void }) {
  const recentOrders = orders.slice(0, 5);

  return (
    <div>
      <Header title="Dashboard" subtitle="Welcome back, John! Here's your logistics overview." onCreateOrder={() => onNavigate('orders')} />
      
      <motion.div variants={container} initial="hidden" animate="show">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                variants={item}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                  </div>
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg ${stat.shadow}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div className="flex items-center gap-1 mt-3">
                  {stat.up ? (
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4 text-red-500" />
                  )}
                  <span className={`text-sm font-semibold ${stat.up ? 'text-emerald-600' : 'text-red-600'}`}>
                    {stat.change}
                  </span>
                  <span className="text-xs text-slate-400 ml-1">vs last month</span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Revenue Overview</h3>
                <p className="text-sm text-slate-500">Monthly revenue & expenses</p>
              </div>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-blue-500" /> Revenue</span>
                <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded-full bg-slate-300" /> Expenses</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#94a3b8" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#94a3b8" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `$${v / 1000}k`} />
                <Tooltip
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}
                  formatter={(value: unknown) => [`$${Number(value).toLocaleString()}`, '']}
                />
                <Area type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={2.5} fill="url(#revGrad)" />
                <Area type="monotone" dataKey="expenses" stroke="#94a3b8" strokeWidth={2} fill="url(#expGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div variants={item} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h3 className="text-lg font-bold text-slate-900 mb-1">Orders by Month</h3>
            <p className="text-sm text-slate-500 mb-6">Last 6 months</p>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Bar dataKey="orders" fill="#3b82f6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Bottom Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Orders */}
          <motion.div variants={item} className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
              <button onClick={() => onNavigate('orders')} className="text-sm text-blue-600 font-semibold hover:text-blue-700">View All →</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50/80">
                  <tr>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Order</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Vehicle</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Route</th>
                    <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Status</th>
                    <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3">Price</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order, i) => (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 * i }}
                      className="border-b border-slate-50 hover:bg-blue-50/30 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4">
                        <span className="font-semibold text-sm text-slate-900">{order.orderNumber}</span>
                        <p className="text-xs text-slate-500 mt-0.5">{order.customer}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm text-slate-700">{order.vehicle.year} {order.vehicle.make} {order.vehicle.model}</span>
                        <p className="text-xs text-slate-400 mt-0.5">{order.vehicle.color}</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-1.5 text-sm text-slate-700">
                          <MapPin className="w-3.5 h-3.5 text-blue-500" />
                          {order.pickup.city}, {order.pickup.state}
                          <span className="text-slate-400">→</span>
                          {order.delivery.city}, {order.delivery.state}
                        </div>
                      </td>
                      <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                      <td className="px-6 py-4 text-right font-semibold text-sm text-slate-900">${order.price.toLocaleString()}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Activity & Drivers */}
          <motion.div variants={item} className="space-y-6">
            {/* Active Drivers */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Active Drivers</h3>
                <button onClick={() => onNavigate('drivers')} className="text-sm text-blue-600 font-semibold hover:text-blue-700">View All</button>
              </div>
              <div className="space-y-3">
                {drivers.filter(d => d.status !== 'offline').slice(0, 4).map((driver, i) => (
                  <motion.div
                    key={driver.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 * i }}
                    className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors"
                  >
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                      driver.status === 'on_route' ? 'bg-gradient-to-br from-blue-500 to-blue-600' : 'bg-gradient-to-br from-emerald-500 to-emerald-600'
                    }`}>
                      {driver.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">{driver.name}</p>
                      <p className="text-xs text-slate-500 truncate">{driver.currentLocation.city}</p>
                    </div>
                    <StatusBadge status={driver.status} />
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Notifications */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold text-slate-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                {notifications.slice(0, 4).map((notif, i) => (
                  <motion.div
                    key={notif.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.1 * i }}
                    className={`flex items-start gap-3 p-2.5 rounded-xl ${!notif.read ? 'bg-blue-50/50' : ''}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      notif.type === 'success' ? 'bg-emerald-100' :
                      notif.type === 'warning' ? 'bg-amber-100' :
                      notif.type === 'error' ? 'bg-red-100' : 'bg-blue-100'
                    }`}>
                      {notif.type === 'success' ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> :
                       notif.type === 'warning' ? <AlertTriangle className="w-4 h-4 text-amber-600" /> :
                       notif.type === 'error' ? <AlertTriangle className="w-4 h-4 text-red-600" /> :
                       <TrendingUp className="w-4 h-4 text-blue-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 truncate">{notif.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{notif.message}</p>
                      <p className="text-xs text-slate-400 mt-1">{notif.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
