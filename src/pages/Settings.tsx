import { motion } from 'framer-motion';
import {
  Settings as SettingsIcon, Palette, Moon, Sun, Monitor,
  Bell, Lock, Eye, Zap, MessageSquare,
  Mail, Phone, Download, Upload, RotateCcw, Save
} from 'lucide-react';
import { useTheme, type ColorScheme } from '../context/ThemeContext';

const colorOptions: { name: ColorScheme; label: string; preview: string }[] = [
  { name: 'blue', label: 'Blue', preview: 'bg-blue-500' },
  { name: 'emerald', label: 'Emerald', preview: 'bg-emerald-500' },
  { name: 'purple', label: 'Purple', preview: 'bg-purple-500' },
  { name: 'amber', label: 'Amber', preview: 'bg-amber-500' },
  { name: 'rose', label: 'Rose', preview: 'bg-rose-500' },
  { name: 'cyan', label: 'Cyan', preview: 'bg-cyan-500' },
  { name: 'indigo', label: 'Indigo', preview: 'bg-indigo-500' },
  { name: 'violet', label: 'Violet', preview: 'bg-violet-500' },
];

const themeOptions = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
];

export default function Settings() {
  const { theme, colorScheme, setTheme, setColorScheme, isDark } = useTheme();

  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const bgColor = isDark ? 'bg-slate-800' : 'bg-white';
  const borderColor = isDark ? 'border-slate-700' : 'border-slate-200';
  const hoverBg = isDark ? 'hover:bg-slate-700' : 'hover:bg-slate-50';

  return (
    <div className={`${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-6xl mx-auto p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className={`w-12 h-12 ${bgColor} rounded-xl flex items-center justify-center shadow-sm`}>
              <SettingsIcon className="w-6 h-6" style={{ color: 'var(--primary-color, #3b82f6)' }} />
            </div>
            <div>
              <h1 className={`text-3xl font-bold ${textColor}`}>Settings</h1>
              <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Customize your experience</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sidebar Navigation */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${bgColor} rounded-2xl p-4 shadow-sm border ${borderColor} h-fit`}
          >
            <nav className="space-y-1">
              {[
                { id: 'appearance', label: 'Appearance', icon: Palette },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'privacy', label: 'Privacy & Security', icon: Lock },
                { id: 'integrations', label: 'Integrations', icon: Zap },
                { id: 'data', label: 'Data & Export', icon: Download },
                { id: 'preferences', label: 'Preferences', icon: SettingsIcon },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                      item.id === 'appearance'
                        ? `${isDark ? 'bg-slate-700 text-blue-400' : 'bg-blue-50 text-blue-700'}`
                        : `${textColor} ${hoverBg}`
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </motion.div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Theme Selection */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-1 flex items-center gap-2`}>
                <Sun className="w-5 h-5" /> Theme
              </h2>
              <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mb-4`}>Choose how you want SuperDispatch to look</p>
              <div className="grid grid-cols-3 gap-4">
                {themeOptions.map((option) => {
                  const Icon = option.icon as any;
                  return (
                    <motion.button
                      key={option.id}
                      onClick={() => setTheme(option.id as any)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                        theme === option.id
                          ? `border-blue-500 ${isDark ? 'bg-blue-500/10' : 'bg-blue-50'}`
                          : `border-transparent ${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'}`
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className={`text-sm font-semibold ${textColor}`}>{option.label}</span>
                      {theme === option.id && (
                        <span className="text-xs font-bold text-blue-500 mt-1">✓ Active</span>
                      )}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Color Scheme Selection */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-1 flex items-center gap-2`}>
                <Palette className="w-5 h-5" /> Color Scheme
              </h2>
              <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'} text-sm mb-4`}>Select your preferred color accent</p>
              <div className="grid grid-cols-4 gap-4">
                {colorOptions.map((color) => (
                  <motion.button
                    key={color.name}
                    onClick={() => setColorScheme(color.name)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 rounded-xl border-2 transition-all flex flex-col items-center gap-2 ${
                      colorScheme === color.name
                        ? `border-${color.preview.split('-')[1]}-500 ${isDark ? 'bg-slate-700' : 'bg-slate-100'}`
                        : `border-transparent ${isDark ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'}`
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${color.preview} shadow-lg`} />
                    <span className={`text-xs font-semibold ${textColor}`}>{color.label}</span>
                    {colorScheme === color.name && (
                      <span className="text-[10px] font-bold text-blue-500">✓</span>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Display Preferences */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                <Eye className="w-5 h-5" /> Display Preferences
              </h2>
              <div className="space-y-4">
                {[
                  { label: 'Compact Layout', description: 'Reduce spacing for more content', enabled: false },
                  { label: 'Animations', description: 'Enable page transition animations', enabled: true },
                  { label: 'Show Tooltips', description: 'Display helpful tooltips on hover', enabled: true },
                  { label: 'Reduce Motion', description: 'Minimize animations for accessibility', enabled: false },
                ].map((pref, i) => (
                  <div key={i} className={`flex items-center justify-between p-3 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'} rounded-xl`}>
                    <div>
                      <p className={`text-sm font-semibold ${textColor}`}>{pref.label}</p>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{pref.description}</p>
                    </div>
                    <button className={`w-12 h-7 rounded-full transition-all ${pref.enabled ? 'bg-blue-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'}`}>
                      <div className={`w-6 h-6 bg-white rounded-full transition-transform ${pref.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Notification Settings */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                <Bell className="w-5 h-5" /> Notifications
              </h2>
              <div className="space-y-3">
                {[
                  { icon: Bell, label: 'Push Notifications', description: 'Order updates and alerts', enabled: true },
                  { icon: Mail, label: 'Email Alerts', description: 'Daily summaries and reports', enabled: true },
                  { icon: MessageSquare, label: 'In-App Messages', description: 'Important notifications', enabled: true },
                  { icon: Phone, label: 'SMS Alerts', description: 'Critical issues only', enabled: false },
                ].map((notif, i) => {
                  const Icon = notif.icon;
                  return (
                    <div key={i} className={`flex items-center justify-between p-3 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'} rounded-xl`}>
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-blue-500" />
                        <div>
                          <p className={`text-sm font-semibold ${textColor}`}>{notif.label}</p>
                          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{notif.description}</p>
                        </div>
                      </div>
                      <button className={`w-12 h-7 rounded-full transition-all ${notif.enabled ? 'bg-blue-500' : isDark ? 'bg-slate-600' : 'bg-slate-300'}`}>
                        <div className={`w-6 h-6 bg-white rounded-full transition-transform ${notif.enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Privacy & Security */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                <Lock className="w-5 h-5" /> Privacy & Security
              </h2>
              <div className="space-y-3">
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors`}>
                  <p className={`text-sm font-semibold ${textColor}`}>Change Password</p>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>Update your password regularly for security</p>
                </button>
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors`}>
                  <p className={`text-sm font-semibold ${textColor}`}>Two-Factor Authentication</p>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>Enable 2FA for added security</p>
                </button>
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors`}>
                  <p className={`text-sm font-semibold ${textColor}`}>Login Activity</p>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>View recent login attempts</p>
                </button>
              </div>
            </motion.div>

            {/* Data & Export */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor}`}
            >
              <h2 className={`text-lg font-bold ${textColor} mb-4 flex items-center gap-2`}>
                <Download className="w-5 h-5" /> Data Management
              </h2>
              <div className="space-y-3">
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors flex items-center justify-between`}>
                  <div>
                    <p className={`text-sm font-semibold ${textColor}`}>Export Data</p>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>Download your data as CSV/JSON</p>
                  </div>
                  <Download className="w-4 h-4 text-blue-500" />
                </button>
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors flex items-center justify-between`}>
                  <div>
                    <p className={`text-sm font-semibold ${textColor}`}>Import Data</p>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>Bulk import orders and customers</p>
                  </div>
                  <Upload className="w-4 h-4 text-blue-500" />
                </button>
                <button className={`w-full p-3 text-left rounded-xl border ${borderColor} ${hoverBg} transition-colors flex items-center justify-between`}>
                  <div>
                    <p className={`text-sm font-semibold text-red-600}`}>Clear Cache</p>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mt-0.5`}>Clear browser cache and local storage</p>
                  </div>
                  <RotateCcw className="w-4 h-4 text-red-500" />
                </button>
              </div>
            </motion.div>

            {/* Save Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex gap-3"
            >
              <button className={`flex-1 py-3 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25`}>
                <Save className="w-4 h-4" /> Save Changes
              </button>
              <button className={`flex-1 py-3 px-6 border ${borderColor} ${textColor} rounded-xl font-semibold ${hoverBg} transition-all flex items-center justify-center gap-2`}>
                <RotateCcw className="w-4 h-4" /> Reset to Default
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
