import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, Users, Settings, Database, Globe, Lock,
  CreditCard, Zap, CheckCircle, Server,
  Mail, Smartphone, Key, ToggleLeft, ToggleRight
} from 'lucide-react';
import Header from '../components/Header';

interface SettingToggle {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export default function Admin() {
  const [activeSection, setActiveSection] = useState('general');
  const [toggles, setToggles] = useState<SettingToggle[]>([
    { id: '1', label: 'SMS Notifications', description: 'Send SMS via Twilio for order updates', enabled: true, icon: Smartphone },
    { id: '2', label: 'Email Notifications', description: 'Email notifications for new orders', enabled: true, icon: Mail },
    { id: '3', label: 'GPS Auto-tracking', description: 'Automatically track driver locations', enabled: true, icon: Globe },
    { id: '4', label: 'Auto-assign Drivers', description: 'Automatically assign nearest available driver', enabled: false, icon: Zap },
    { id: '5', label: 'Payment Auto-capture', description: 'Auto-capture payments on delivery confirmation', enabled: true, icon: CreditCard },
    { id: '6', label: 'Two-Factor Auth', description: 'Require 2FA for admin accounts', enabled: true, icon: Lock },
  ]);

  const handleToggle = (id: string) => {
    setToggles(prev => prev.map(t => t.id === id ? { ...t, enabled: !t.enabled } : t));
  };

  const sections = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'system', label: 'System', icon: Server },
  ];

  return (
    <div>
      <Header title="Admin Dashboard" subtitle="System configuration and management" />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Nav */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 h-fit"
        >
          <nav className="space-y-1">
            {sections.map(section => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                    activeSection === section.id
                      ? 'bg-blue-50 text-blue-700'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                </button>
              );
            })}
          </nav>
        </motion.div>

        {/* Content */}
        <div className="lg:col-span-3 space-y-6">
          {activeSection === 'general' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              {/* System Status */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-blue-600" /> System Status
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'API Status', value: 'Operational', color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Database', value: 'Healthy', color: 'text-emerald-600 bg-emerald-50' },
                    { label: 'Uptime', value: '99.98%', color: 'text-blue-600 bg-blue-50' },
                  ].map((item, i) => (
                    <div key={i} className={`p-4 rounded-xl ${item.color}`}>
                      <p className="text-xs font-medium opacity-70">{item.label}</p>
                      <p className="text-lg font-bold mt-1 flex items-center gap-1.5">
                        <CheckCircle className="w-4 h-4" /> {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Settings Toggles */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-blue-600" /> Platform Settings
                </h3>
                <div className="space-y-4">
                  {toggles.map((toggle) => {
                    const Icon = toggle.icon;
                    return (
                      <div key={toggle.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                            <Icon className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900">{toggle.label}</p>
                            <p className="text-xs text-slate-500">{toggle.description}</p>
                          </div>
                        </div>
                        <button onClick={() => handleToggle(toggle.id)} className="transition-colors">
                          {toggle.enabled ? (
                            <ToggleRight className="w-8 h-8 text-blue-600" />
                          ) : (
                            <ToggleLeft className="w-8 h-8 text-slate-300" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'integrations' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-amber-500" /> API Integrations
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'Twilio (SMS)', status: 'Connected', key: 'AC...83de', color: 'border-red-200 bg-red-50' },
                    { name: 'Stripe (Payments)', status: 'Connected', key: 'sk...x9f2', color: 'border-purple-200 bg-purple-50' },
                    { name: 'Google Maps API', status: 'Connected', key: 'AIza...7kLm', color: 'border-blue-200 bg-blue-50' },
                    { name: 'SendGrid (Email)', status: 'Connected', key: 'SG...p4n1', color: 'border-emerald-200 bg-emerald-50' },
                    { name: 'PostgreSQL', status: 'Connected', key: 'db.super...com:5432', color: 'border-cyan-200 bg-cyan-50' },
                  ].map((integration, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 * i }}
                      className={`flex items-center justify-between p-4 rounded-xl border ${integration.color}`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                          <Database className="w-5 h-5 text-slate-600" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">{integration.name}</p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Key className="w-3 h-3 text-slate-400" />
                            <span className="text-xs text-slate-500 font-mono">{integration.key}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                          <CheckCircle className="w-3.5 h-3.5" /> {integration.status}
                        </span>
                        <button className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg hover:bg-slate-50 font-medium">Configure</button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4">Technology Stack</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    'Next.js / React', 'Node.js', 'PostgreSQL', 'Twilio SMS', 'Stripe Payments', 'Google Maps',
                    'TypeScript', 'Tailwind CSS', 'Redis Cache', 'Docker', 'AWS S3', 'JWT Auth'
                  ].map((tech, i) => (
                    <motion.div
                      key={tech}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.04 * i }}
                      className="flex items-center gap-2 px-4 py-3 bg-slate-50 rounded-xl text-sm font-medium text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors cursor-default"
                    >
                      <Zap className="w-3.5 h-3.5 text-amber-500" /> {tech}
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'users' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" /> User Accounts
                  </h3>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700">+ Add User</button>
                </div>
                <table className="w-full">
                  <thead className="bg-slate-50/80">
                    <tr>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">User</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Role</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Last Active</th>
                      <th className="text-left text-xs font-semibold text-slate-500 uppercase px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'John Doe', email: 'john@superdispatch.com', role: 'Super Admin', active: '2 min ago', status: 'online' },
                      { name: 'Jane Smith', email: 'jane@superdispatch.com', role: 'Admin', active: '1 hour ago', status: 'online' },
                      { name: 'Bob Wilson', email: 'bob@superdispatch.com', role: 'Dispatcher', active: '3 hours ago', status: 'offline' },
                      { name: 'Amy Chen', email: 'amy@superdispatch.com', role: 'Accounting', active: '1 day ago', status: 'offline' },
                    ].map((user, i) => (
                      <tr key={i} className="border-b border-slate-50">
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                              {user.name.split(' ').map(n => n[0]).join('')}
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                              <p className="text-xs text-slate-500">{user.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-3"><span className="text-sm text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg font-medium">{user.role}</span></td>
                        <td className="px-4 py-3 text-sm text-slate-500">{user.active}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold ${user.status === 'online' ? 'text-emerald-600' : 'text-slate-400'}`}>
                            <span className={`w-2 h-2 rounded-full ${user.status === 'online' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                            {user.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeSection === 'security' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Lock className="w-5 h-5 text-blue-600" /> Security Settings
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Password Policy', value: 'Min 12 chars, uppercase, number, special', action: 'Configure' },
                    { label: 'Session Timeout', value: '30 minutes', action: 'Change' },
                    { label: 'IP Whitelist', value: '3 IPs configured', action: 'Manage' },
                    { label: 'API Rate Limiting', value: '100 req/min per key', action: 'Configure' },
                    { label: 'Audit Logs', value: 'Last 90 days retained', action: 'View Logs' },
                    { label: 'Data Encryption', value: 'AES-256 at rest, TLS 1.3 in transit', action: 'Details' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.label}</p>
                        <p className="text-xs text-slate-500">{item.value}</p>
                      </div>
                      <button className="px-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg hover:bg-slate-50 font-medium text-blue-600">{item.action}</button>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeSection === 'system' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-600" /> System Information
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Platform Version', value: 'v2.4.1' },
                    { label: 'Environment', value: 'Production' },
                    { label: 'Node.js', value: 'v20.10.0' },
                    { label: 'Database', value: 'PostgreSQL 16.1' },
                    { label: 'Redis', value: 'v7.2.3' },
                    { label: 'Last Deploy', value: 'Dec 16, 2024 08:30 UTC' },
                    { label: 'Memory Usage', value: '2.4 GB / 8 GB' },
                    { label: 'CPU Usage', value: '23%' },
                    { label: 'Storage', value: '45 GB / 100 GB' },
                    { label: 'Active Connections', value: '127' },
                  ].map((item, i) => (
                    <div key={i} className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
