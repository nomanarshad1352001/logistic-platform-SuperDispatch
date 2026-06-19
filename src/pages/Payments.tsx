import { motion } from 'framer-motion';
import {
  CreditCard, DollarSign, ArrowUpRight, ArrowDownRight,
  CheckCircle, Clock, Download, TrendingUp
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';

const payments = [
  { id: '1', order: 'SD-2024-0849', customer: 'Coastal Motors', amount: 1680, status: 'paid', date: '2024-12-14', method: 'ACH Transfer' },
  { id: '2', order: 'SD-2024-0848', customer: 'Premier Auto Group', amount: 980, status: 'processing', date: '2024-12-16', method: 'Credit Card' },
  { id: '3', order: 'SD-2024-0847', customer: 'AutoMax Dealership', amount: 1450, status: 'processing', date: '2024-12-15', method: 'ACH Transfer' },
  { id: '4', order: 'SD-2024-0854', customer: 'AutoMax Dealership', amount: 820, status: 'paid', date: '2024-12-08', method: 'Credit Card' },
  { id: '5', order: 'SD-2024-0851', customer: 'Pacific Auto Exchange', amount: 1200, status: 'processing', date: '2024-12-14', method: 'Wire Transfer' },
  { id: '6', order: 'SD-2024-0852', customer: 'Sunrise Auto Mall', amount: 750, status: 'paid', date: '2024-12-12', method: 'Credit Card' },
  { id: '7', order: 'SD-2024-0850', customer: 'Valley Auto Sales', amount: 890, status: 'failed', date: '2024-12-16', method: 'ACH Transfer' },
];

const payoutData = [
  { id: '1', driver: 'Marcus Rivera', amount: 1680, status: 'paid', date: '2024-12-15' },
  { id: '2', driver: 'James Thompson', amount: 1380, status: 'processing', date: '2024-12-16' },
  { id: '3', driver: 'Carlos Mendez', amount: 1300, status: 'paid', date: '2024-12-14' },
  { id: '4', driver: 'Elena Vasquez', amount: 920, status: 'processing', date: '2024-12-16' },
  { id: '5', driver: 'Lisa Chen', amount: 580, status: 'paid', date: '2024-12-13' },
];

const monthlyPayments = [
  { month: 'Jul', received: 38000, paid: 26000 },
  { month: 'Aug', received: 44000, paid: 30000 },
  { month: 'Sep', received: 48000, paid: 32000 },
  { month: 'Oct', received: 56000, paid: 37000 },
  { month: 'Nov', received: 51000, paid: 34000 },
  { month: 'Dec', received: 62000, paid: 41000 },
];

const methodData = [
  { name: 'ACH Transfer', value: 45, color: '#3b82f6' },
  { name: 'Credit Card', value: 35, color: '#10b981' },
  { name: 'Wire Transfer', value: 15, color: '#8b5cf6' },
  { name: 'Check', value: 5, color: '#f59e0b' },
];

export default function Payments() {
  return (
    <div>
      <Header title="Payments" subtitle="Manage billing, invoices, and driver payouts" />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
        {[
          { label: 'Total Received', value: '$243,600', change: '+18.2%', up: true, icon: DollarSign, color: 'from-emerald-500 to-emerald-600' },
          { label: 'Pending', value: '$3,630', change: '3 invoices', up: true, icon: Clock, color: 'from-amber-500 to-amber-600' },
          { label: 'Total Payouts', value: '$187,800', change: '+15.4%', up: true, icon: CreditCard, color: 'from-blue-500 to-blue-600' },
          { label: 'Net Revenue', value: '$55,800', change: '+23.1%', up: true, icon: TrendingUp, color: 'from-violet-500 to-violet-600' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-lg transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500 font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
                </div>
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex items-center gap-1 mt-3">
                {stat.up ? <ArrowUpRight className="w-4 h-4 text-emerald-500" /> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
                <span className="text-sm font-semibold text-emerald-600">{stat.change}</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Payment Flow</h3>
          <p className="text-sm text-slate-500 mb-6">Received vs Paid to Carriers</p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyPayments}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={v => `$${v / 1000}k`} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} formatter={(value: unknown) => [`$${Number(value).toLocaleString()}`, '']} />
              <Bar dataKey="received" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Received" />
              <Bar dataKey="paid" fill="#10b981" radius={[4, 4, 0, 0]} name="Paid Out" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
        >
          <h3 className="text-lg font-bold text-slate-900 mb-1">Payment Methods</h3>
          <p className="text-sm text-slate-500 mb-4">Distribution by type</p>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={methodData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                {methodData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {methodData.map(m => (
              <div key={m.name} className="flex items-center gap-2 text-sm">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: m.color }} />
                <span className="flex-1 text-slate-600">{m.name}</span>
                <span className="font-semibold text-slate-900">{m.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Payment Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Payments */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Customer Payments</h3>
            <button className="text-sm text-blue-600 font-semibold flex items-center gap-1"><Download className="w-4 h-4" /> Export</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Order</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Customer</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase px-6 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {payments.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                    className="border-b border-slate-50 hover:bg-slate-50/50"
                  >
                    <td className="px-6 py-3 text-sm font-semibold text-blue-600">{p.order}</td>
                    <td className="px-6 py-3 text-sm text-slate-700">{p.customer}</td>
                    <td className="px-6 py-3 text-sm font-bold text-right text-slate-900">${p.amount.toLocaleString()}</td>
                    <td className="px-6 py-3"><StatusBadge status={p.status} /></td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Driver Payouts */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Driver Payouts</h3>
            <button className="text-sm text-blue-600 font-semibold flex items-center gap-1"><Download className="w-4 h-4" /> Export</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Driver</th>
                  <th className="text-right text-xs font-semibold text-slate-500 uppercase px-6 py-3">Amount</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Status</th>
                  <th className="text-left text-xs font-semibold text-slate-500 uppercase px-6 py-3">Date</th>
                </tr>
              </thead>
              <tbody>
                {payoutData.map((p, i) => (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.05 * i }}
                    className="border-b border-slate-50 hover:bg-slate-50/50"
                  >
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xs">
                          {p.driver.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="text-sm font-medium text-slate-900">{p.driver}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm font-bold text-right text-slate-900">${p.amount.toLocaleString()}</td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-1.5 text-sm">
                        {p.status === 'paid' ? <CheckCircle className="w-4 h-4 text-emerald-500" /> : <Clock className="w-4 h-4 text-amber-500" />}
                        <span className={p.status === 'paid' ? 'text-emerald-600 font-semibold' : 'text-amber-600 font-semibold'}>{p.status === 'paid' ? 'Paid' : 'Processing'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-3 text-sm text-slate-500">{p.date}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
