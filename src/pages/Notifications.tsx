import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bell, CheckCircle, AlertTriangle, Info, XCircle,
  Check, Trash2, Mail, Smartphone
} from 'lucide-react';
import Header from '../components/Header';
import { notifications } from '../data/dummyData';

const allNotifications = [
  ...notifications,
  { id: '7', type: 'info' as const, title: 'System Update', message: 'Platform v2.4.1 deployed successfully. All services operational.', time: '2 days ago', read: true },
  { id: '8', type: 'success' as const, title: 'SMS Delivered', message: 'Driver notification sent to Marcus Rivera for SD-2024-0847.', time: '3 days ago', read: true },
  { id: '9', type: 'warning' as const, title: 'Payment Retry', message: 'Payment for SD-2024-0850 failed. Retrying in 24 hours.', time: '3 days ago', read: true },
  { id: '10', type: 'info' as const, title: 'New Customer', message: 'Elite Motors has registered and placed their first order.', time: '4 days ago', read: true },
];

const getIcon = (type: string) => {
  switch (type) {
    case 'success': return <CheckCircle className="w-5 h-5 text-emerald-500" />;
    case 'warning': return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    case 'error': return <XCircle className="w-5 h-5 text-red-500" />;
    default: return <Info className="w-5 h-5 text-blue-500" />;
  }
};

const getBg = (type: string, read: boolean) => {
  if (!read) {
    switch (type) {
      case 'success': return 'bg-emerald-50/50 border-emerald-100';
      case 'warning': return 'bg-amber-50/50 border-amber-100';
      case 'error': return 'bg-red-50/50 border-red-100';
      default: return 'bg-blue-50/50 border-blue-100';
    }
  }
  return 'bg-white border-slate-100';
};

export default function Notifications() {
  const [filter, setFilter] = useState('all');
  const [notifs, setNotifs] = useState(allNotifications);

  const filtered = filter === 'all' ? notifs :
    filter === 'unread' ? notifs.filter(n => !n.read) :
    notifs.filter(n => n.type === filter);

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div>
      <Header title="Notifications" subtitle={`${notifs.filter(n => !n.read).length} unread notifications`} />

      {/* Notification Settings */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { icon: Bell, label: 'Push Notifications', status: 'Enabled', color: 'bg-blue-50 text-blue-700 border-blue-200' },
          { icon: Mail, label: 'Email Alerts', status: 'Enabled', color: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
          { icon: Smartphone, label: 'SMS Alerts', status: 'Enabled', color: 'bg-purple-50 text-purple-700 border-purple-200' },
        ].map((channel, i) => {
          const Icon = channel.icon;
          return (
            <motion.div
              key={channel.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className={`rounded-xl p-4 border flex items-center gap-3 ${channel.color}`}
            >
              <Icon className="w-5 h-5" />
              <div className="flex-1">
                <p className="text-sm font-semibold">{channel.label}</p>
                <p className="text-xs opacity-70">{channel.status}</p>
              </div>
              <div className="w-2 h-2 bg-emerald-500 rounded-full" />
            </motion.div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {['all', 'unread', 'success', 'info', 'warning', 'error'].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === f
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button onClick={markAllRead} className="flex items-center gap-2 px-4 py-2 text-sm text-blue-600 font-semibold hover:bg-blue-50 rounded-xl transition-colors">
            <Check className="w-4 h-4" /> Mark All Read
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-red-600 font-semibold hover:bg-red-50 rounded-xl transition-colors">
            <Trash2 className="w-4 h-4" /> Clear All
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filtered.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            className={`rounded-xl p-4 border shadow-sm hover:shadow-md transition-all cursor-pointer ${getBg(notif.type, notif.read)}`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5">{getIcon(notif.type)}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className={`text-sm font-semibold ${!notif.read ? 'text-slate-900' : 'text-slate-700'}`}>{notif.title}</h4>
                    <p className="text-sm text-slate-600 mt-1">{notif.message}</p>
                  </div>
                  {!notif.read && <div className="w-2.5 h-2.5 bg-blue-500 rounded-full flex-shrink-0 mt-1" />}
                </div>
                <p className="text-xs text-slate-400 mt-2">{notif.time}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
