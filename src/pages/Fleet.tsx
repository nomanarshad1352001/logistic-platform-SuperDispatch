import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Truck, Plus, Edit, Trash2, Eye, MoreVertical, X,
  AlertTriangle, CheckCircle, Calendar, MapPin, Phone
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface Vehicle {
  id: string;
  licensePlate: string;
  model: string;
  year: number;
  type: string;
  status: 'active' | 'maintenance' | 'inactive';
  driver: string;
  lastMaintenance: string;
  nextMaintenance: string;
  mileage: number;
  capacity: string;
}

export default function Fleet() {
  const { isDark } = useTheme();
  const [vehicles] = useState<Vehicle[]>([
    { id: '1', licensePlate: 'TX-4829-HK', model: 'Open 8-car hauler', year: 2022, type: 'Open Trailer', status: 'active', driver: 'Marcus Rivera', lastMaintenance: '2024-11-20', nextMaintenance: '2025-02-20', mileage: 127450, capacity: '8 vehicles' },
    { id: '2', licensePlate: 'NY-7391-DL', model: 'Enclosed 3-car trailer', year: 2021, type: 'Enclosed Trailer', status: 'active', driver: 'James Thompson', lastMaintenance: '2024-10-15', nextMaintenance: '2025-01-15', mileage: 98320, capacity: '3 vehicles' },
    { id: '3', licensePlate: 'WA-2156-KP', model: 'Enclosed 2-car trailer', year: 2023, type: 'Enclosed Trailer', status: 'active', driver: 'Elena Vasquez', lastMaintenance: '2024-12-01', nextMaintenance: '2025-03-01', mileage: 34200, capacity: '2 vehicles' },
    { id: '4', licensePlate: 'FL-8834-WZ', model: 'Open 6-car hauler', year: 2020, type: 'Open Trailer', status: 'maintenance', driver: 'Carlos Mendez', lastMaintenance: '2024-11-30', nextMaintenance: '2025-02-28', mileage: 156890, capacity: '6 vehicles' },
    { id: '5', licensePlate: 'CA-5521-MN', model: 'Flatbed trailer', year: 2019, type: 'Flatbed', status: 'inactive', driver: 'Derek Washington', lastMaintenance: '2024-09-10', nextMaintenance: '2025-01-10', mileage: 201340, capacity: '2 heavy vehicles' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const bgColor = isDark ? 'bg-slate-800' : 'bg-white';
  const borderColor = isDark ? 'border-slate-700' : 'border-slate-200';
  const hoverBg = isDark ? 'hover:bg-slate-700' : 'hover:bg-slate-50';

  const statusColors = {
    active: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300',
    maintenance: 'bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300',
    inactive: 'bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300',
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
            <h1 className={`text-3xl font-bold ${textColor} mb-2`}>Fleet Management</h1>
            <p className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Manage and track your vehicle fleet</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 shadow-lg shadow-blue-500/25 transition-all"
          >
            <Plus className="w-5 h-5" /> Add Vehicle
          </motion.button>
        </motion.div>

        {/* Fleet Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Vehicles', value: vehicles.length, icon: Truck, color: 'from-blue-500 to-blue-600' },
            { label: 'Active', value: vehicles.filter(v => v.status === 'active').length, icon: CheckCircle, color: 'from-emerald-500 to-emerald-600' },
            { label: 'Maintenance', value: vehicles.filter(v => v.status === 'maintenance').length, icon: AlertTriangle, color: 'from-amber-500 to-amber-600' },
            { label: 'Total Mileage', value: `${(vehicles.reduce((a, v) => a + v.mileage, 0) / 1000).toFixed(1)}k mi`, icon: MapPin, color: 'from-purple-500 to-purple-600' },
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

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle, i) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              whileHover={{ y: -4 }}
              className={`${bgColor} rounded-2xl p-6 shadow-sm border ${borderColor} group hover:shadow-lg transition-all`}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full ${statusColors[vehicle.status]}`}>
                    {vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1)}
                  </span>
                  <h3 className={`text-lg font-bold ${textColor} mt-2`}>{vehicle.licensePlate}</h3>
                  <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{vehicle.model}</p>
                </div>
                <div className={`w-10 h-10 rounded-lg ${isDark ? 'bg-slate-700' : 'bg-slate-100'} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity`}>
                  <MoreVertical className="w-5 h-5 text-slate-500" />
                </div>
              </div>

              <div className="space-y-2.5 mb-4 pb-4 border-b border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-blue-500" />
                  <span className={textColor}>Year: {vehicle.year}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  <span className={textColor}>{vehicle.type}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-amber-500" />
                  <span className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{vehicle.driver}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <MapPin className="w-4 h-4 text-purple-500" />
                  <span className={`${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{vehicle.mileage.toLocaleString()} mi</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-4">
                <div>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Last Service</p>
                  <p className={`text-xs font-medium ${textColor}`}>{vehicle.lastMaintenance}</p>
                </div>
                <div>
                  <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Next Service</p>
                  <p className={`text-xs font-medium ${textColor}`}>{vehicle.nextMaintenance}</p>
                </div>
              </div>

              <div className="flex gap-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setSelectedVehicle(vehicle);
                    setShowDetailsModal(true);
                  }}
                  className={`flex-1 py-2.5 rounded-lg ${isDark ? 'bg-blue-500/20 text-blue-400 hover:bg-blue-500/30' : 'bg-blue-50 text-blue-700 hover:bg-blue-100'} text-sm font-semibold transition-colors flex items-center justify-center gap-1`}
                >
                  <Eye className="w-4 h-4" /> Details
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex-1 py-2.5 rounded-lg ${isDark ? 'bg-amber-500/20 text-amber-400 hover:bg-amber-500/30' : 'bg-amber-50 text-amber-700 hover:bg-amber-100'} text-sm font-semibold transition-colors flex items-center justify-center gap-1`}
                >
                  <Edit className="w-4 h-4" /> Edit
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Vehicle Modal */}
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
                  <h2 className={`text-xl font-bold ${textColor}`}>Add Vehicle</h2>
                  <button onClick={() => setShowAddModal(false)} className={`p-2 ${hoverBg} rounded-lg transition-colors`}>
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddModal(false); }}>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>License Plate</label>
                    <input placeholder="TX-1234-XY" className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`} />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Model</label>
                    <input placeholder="Open 8-car hauler" className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`} />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Type</label>
                    <select className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`}>
                      <option>Open Trailer</option>
                      <option>Enclosed Trailer</option>
                      <option>Flatbed</option>
                      <option>Tractor Unit</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${textColor} mb-1.5`}>Year</label>
                    <input type="number" placeholder="2024" className={`w-full px-4 py-2.5 border ${borderColor} ${bgColor} ${textColor} rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20`} />
                  </div>
                  <div className="flex gap-3 pt-4">
                    <button type="button" onClick={() => setShowAddModal(false)} className={`flex-1 px-4 py-2.5 border ${borderColor} ${textColor} rounded-xl font-semibold ${hoverBg} transition-colors`}>Cancel</button>
                    <button type="submit" className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25">
                      <Plus className="w-4 h-4" /> Add Vehicle
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Vehicle Details Modal */}
        <AnimatePresence>
          {showDetailsModal && selectedVehicle && (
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
                  <h2 className={`text-xl font-bold ${textColor}`}>Vehicle Details</h2>
                  <button onClick={() => setShowDetailsModal(false)} className={`p-2 ${hoverBg} rounded-lg transition-colors`}>
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
                <div className="space-y-4">
                  <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>License Plate</p>
                    <p className={`text-lg font-bold ${textColor}`}>{selectedVehicle.licensePlate}</p>
                  </div>
                  <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Model</p>
                    <p className={`text-sm font-medium ${textColor}`}>{selectedVehicle.model}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Year</p>
                      <p className={`text-lg font-bold ${textColor}`}>{selectedVehicle.year}</p>
                    </div>
                    <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                      <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Type</p>
                      <p className={`text-sm font-bold ${textColor}`}>{selectedVehicle.type}</p>
                    </div>
                  </div>
                  <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Status</p>
                    <span className={`text-sm font-bold px-3 py-1 rounded-full inline-block ${statusColors[selectedVehicle.status]}`}>
                      {selectedVehicle.status.charAt(0).toUpperCase() + selectedVehicle.status.slice(1)}
                    </span>
                  </div>
                  <div className={`rounded-xl p-4 ${isDark ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                    <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'} mb-1`}>Assigned Driver</p>
                    <p className={`text-sm font-medium ${textColor}`}>{selectedVehicle.driver}</p>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <button className={`flex-1 py-2.5 border ${borderColor} ${textColor} rounded-lg font-medium ${hoverBg} transition-colors flex items-center justify-center gap-2`}>
                      <Edit className="w-4 h-4" /> Edit
                    </button>
                    <button className={`flex-1 py-2.5 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors flex items-center justify-center gap-2 shadow-lg shadow-red-500/25`}>
                      <Trash2 className="w-4 h-4" /> Delete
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
