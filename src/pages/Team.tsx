import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Plus, Mail, MoreVertical, X,
  Edit, Trash2, Eye, UserCheck, Send, MessageSquare
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'dispatcher' | 'viewer';
  status: 'active' | 'inactive';
  joinDate: string;
  lastActive: string;
}

export default function Team() {
  const { isDark } = useTheme();
  const [members] = useState<TeamMember[]>([
    { id: '1', name: 'John Doe', email: 'john@superdispatch.com', role: 'admin', status: 'active', joinDate: '2023-01-15', lastActive: '2 min ago' },
    { id: '2', name: 'Jane Smith', email: 'jane@superdispatch.com', role: 'manager', status: 'active', joinDate: '2023-03-20', lastActive: '1 hour ago' },
    { id: '3', name: 'Bob Wilson', email: 'bob@superdispatch.com', role: 'dispatcher', status: 'active', joinDate: '2023-06-10', lastActive: '30 min ago' },
    { id: '4', name: 'Amy Chen', email: 'amy@superdispatch.com', role: 'dispatcher', status: 'inactive', joinDate: '2023-09-05', lastActive: '3 days ago' },
    { id: '5', name: 'Mike Johnson', email: 'mike@superdispatch.com', role: 'viewer', status: 'active', joinDate: '2024-01-12', lastActive: '45 min ago' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const bgColor = isDark ? 'bg-slate-800' : 'bg-white';
  const borderColor = isDark ? 'border-slate-700' : 'border-slate-200';
  const hoverBg = isDark ? 'hover:bg-slate-700' : 'hover:bg-slate-50';

  const roleColors = {
    admin: 'bg-purple-100 text-purple-700 dark:bg-purple-500/20 dark:text-purple-300',
    manager: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300',
    dispatcher: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    viewer: 'bg-slate-100 text-slate-700 dark:bg-slate-500/20 dark:text-slate-300',
  };

  return (
    <div className={`${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}>
      <div className="max-w-7xl mx-auto p-6 lg:p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between mb-8"
        >
          <div>
            <h1 className={`text-3xl font-bold ${textColor} mb-2`}>Team Management</h1>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Manage your team members and permissions</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all"
          >
            <Plus className="w-5 h-5" /> Add Team Member
          </motion.button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {[
            { label: 'Total Members', value: members.length, icon: Users, color: 'from-blue-500 to-blue-600' },
            { label: 'Active Now', value: members.filter(m => m.lastActive.includes('min')).length, icon: UserCheck, color: 'from-emerald-500 to-emerald-600' },
            { label: 'Pending Invites', value: 2, icon: Mail, color: 'from-amber-500 to-amber-600' },
          ].map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * i }}
                whileHover={{ y: -4 }}
                className={`${bgColor} rounded-xl p-4 shadow-sm border ${borderColor} flex items-center gap-4`}
              >
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
                  <p className={`text-2xl font-bold ${textColor}`}>{stat.value}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Team Members Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`${bgColor} rounded-2xl shadow-sm border ${borderColor} overflow-hidden`}
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${isDark ? 'bg-slate-700/50' : 'bg-slate-50/80'}`}>
                <tr>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Member</th>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Role</th>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Status</th>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Last Active</th>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Joined</th>
                  <th className={`text-left text-xs font-semibold ${isDark ? 'text-slate-400' : 'text-slate-500'} uppercase px-6 py-3`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member, i) => (
                  <motion.tr
                    key={member.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className={`border-b ${borderColor} ${isDark ? 'hover:bg-slate-700/30' : 'hover:bg-slate-50'} transition-colors`}
                  >
                    <td className={`px-6 py-4`}>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className={`text-sm font-semibold ${textColor}`}>{member.name}</p>
                          <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{member.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className={`px-6 py-4`}>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${roleColors[member.role]}`}>
                        {member.role.charAt(0).toUpperCase() + member.role.slice(1)}
                      </span>
                    </td>
                    <td className={`px-6 py-4`}>
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${member.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                        <span className={`text-sm font-medium ${member.status === 'active' ? 'text-emerald-600' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          {member.status.charAt(0).toUpperCase() + member.status.slice(1)}
                        </span>
                      </div>
                    </td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{member.lastActive}</td>
                    <td className={`px-6 py-4 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{member.joinDate}</td>
                    <td className={`px-6 py-4`}>
                      <div className="flex items-center gap-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => {
                            setSelectedMember(member);
                            setShowDetailsModal(true);
                          }}
                          className={`p-2 rounded-lg ${hoverBg} transition-colors`}
                          title="View details"
                        >
                          <Eye className="w-4 h-4 text-blue-500" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className={`p-2 rounded-lg ${hoverBg} transition-colors`}
                          title="Send message"
                        >
                          <MessageSquare className="w-4 h-4 text-green-500" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className={`p-2 rounded-lg ${hoverBg} transition-colors`}
                          title="Edit"
                        >
                          <Edit className="w-4 h-4 text-amber-500" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className={`p-2 rounded-lg ${hoverBg} transition-colors`}
                          title="More options"
                        >
                          <MoreVertical className="w-4 h-4 text-slate-500" />
                        </motion.button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Add Member Modal */}
        <AnimatePresence>
          {showAddModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowAddModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className={`${bgColor} rounded-2xl shadow-2xl max-w-md w-full p-6`}
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-xl font-bold ${textColor}`}>Add Team Member</h2>
                  <button onClick={() => setShowAddModal(false)} className={`p-2 ${hoverBg} rounded-lg transition-colors`}>
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }}>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Full Name</label>
                    <input placeholder="John Doe" className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`} />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Email Address</label>
                    <input type="email" placeholder="john@company.com" className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`} />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Role</label>
                    <select className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`}>
                      <option>Dispatcher</option>
                      <option>Manager</option>
                      <option>Viewer</option>
                      <option>Admin</option>
                    </select>
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="button" onClick={() => setShowAddModal(false)} className={`flex-1 px-4 py-2.5 border ${borderColor} ${textColor} rounded-xl font-semibold ${hoverBg} transition-colors`}>Cancel</button>
                    <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25">
                      <Send className="w-4 h-4" /> Send Invite
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Member Details Modal */}
        <AnimatePresence>
          {showDetailsModal && selectedMember && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setShowDetailsModal(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className={`${bgColor} rounded-2xl shadow-2xl max-w-md w-full p-6`}
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className={`text-xl font-bold ${textColor}`}>Member Details</h2>
                  <button onClick={() => setShowDetailsModal(false)} className={`p-2 ${hoverBg} rounded-lg transition-colors`}>
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center text-white text-2xl font-bold">
                      {selectedMember.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold ${textColor}`}>{selectedMember.name}</h3>
                      <span className={`text-xs font-bold px-3 py-1 rounded-full ${roleColors[selectedMember.role]}`}>
                        {selectedMember.role.charAt(0).toUpperCase() + selectedMember.role.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Email</p>
                    <p className={`text-sm font-medium ${textColor}`}>{selectedMember.email}</p>
                  </div>
                  <div>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Status</p>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${selectedMember.status === 'active' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                      <span className={`text-sm font-medium ${selectedMember.status === 'active' ? 'text-emerald-600' : isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        {selectedMember.status.charAt(0).toUpperCase() + selectedMember.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Last Active</p>
                    <p className={`text-sm font-medium ${textColor}`}>{selectedMember.lastActive}</p>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <button className={`flex-1 py-2.5 border ${borderColor} ${textColor} rounded-lg font-medium ${hoverBg} transition-colors flex items-center justify-center gap-2`}>
                      <Edit className="w-4 h-4" /> Edit
                    </button>
                    <button className={`flex-1 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-500/25`}>
                      <Trash2 className="w-4 h-4" /> Remove
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
