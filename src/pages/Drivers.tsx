import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, MapPin, Package, Phone, Mail, Truck as TruckIcon,
  X, MessageSquare
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import { drivers, Driver } from '../data/dummyData';

export default function Drivers() {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filtered = statusFilter === 'all' ? drivers : drivers.filter(d => d.status === statusFilter);

  return (
    <div>
      <Header title="Drivers" subtitle={`${drivers.length} registered drivers`} />

      {/* Status Filter */}
      <div className="flex items-center gap-3 mb-6">
        {['all', 'available', 'on_route', 'offline'].map(s => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              statusFilter === s
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s === 'all' ? 'All Drivers' : s.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((driver, i) => (
          <motion.div
            key={driver.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * i }}
            whileHover={{ y: -4 }}
            onClick={() => setSelectedDriver(driver)}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 cursor-pointer hover:shadow-lg transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold ${
                  driver.status === 'on_route' ? 'bg-gradient-to-br from-blue-500 to-blue-600' :
                  driver.status === 'available' ? 'bg-gradient-to-br from-emerald-500 to-emerald-600' :
                  'bg-gradient-to-br from-slate-400 to-slate-500'
                }`}>
                  {driver.avatar}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">{driver.name}</h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    <span className="text-sm text-slate-600 font-medium">{driver.rating}</span>
                    <span className="text-xs text-slate-400">({driver.totalDeliveries} trips)</span>
                  </div>
                </div>
              </div>
              <StatusBadge status={driver.status} />
            </div>

            <div className="space-y-2.5 text-sm">
              <div className="flex items-center gap-2 text-slate-600">
                <TruckIcon className="w-4 h-4 text-blue-500" />
                <span>{driver.truckType}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span>{driver.currentLocation.city}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <Package className="w-4 h-4 text-purple-500" />
                <span>{driver.activeOrders} active order{driver.activeOrders !== 1 ? 's' : ''}</span>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Total Earnings</p>
                <p className="text-lg font-bold text-slate-900">${driver.earnings.toLocaleString()}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                  <Phone className="w-4 h-4" />
                </button>
                <button className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors" onClick={(e) => { e.stopPropagation(); }}>
                  <MessageSquare className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Driver Detail Modal */}
      <AnimatePresence>
        {selectedDriver && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedDriver(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative p-6 bg-gradient-to-r from-blue-600 to-blue-700 rounded-t-2xl text-white">
                <button onClick={() => setSelectedDriver(null)} className="absolute top-4 right-4 p-1.5 bg-white/10 rounded-lg hover:bg-white/20">
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center text-xl font-bold">{selectedDriver.avatar}</div>
                  <div>
                    <h2 className="text-xl font-bold">{selectedDriver.name}</h2>
                    <p className="text-blue-200">{selectedDriver.truckType}</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={`w-4 h-4 ${i < Math.floor(selectedDriver.rating) ? 'text-amber-400 fill-amber-400' : 'text-white/30'}`} />
                      ))}
                      <span className="text-sm ml-1">{selectedDriver.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-xl">
                    <p className="text-xl font-bold text-blue-700">{selectedDriver.totalDeliveries}</p>
                    <p className="text-xs text-slate-500">Deliveries</p>
                  </div>
                  <div className="text-center p-3 bg-emerald-50 rounded-xl">
                    <p className="text-xl font-bold text-emerald-700">${(selectedDriver.earnings / 1000).toFixed(1)}k</p>
                    <p className="text-xs text-slate-500">Earnings</p>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-xl">
                    <p className="text-xl font-bold text-purple-700">{selectedDriver.activeOrders}</p>
                    <p className="text-xs text-slate-500">Active</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm"><Mail className="w-4 h-4 text-slate-400" /> <span>{selectedDriver.email}</span></div>
                  <div className="flex items-center gap-3 text-sm"><Phone className="w-4 h-4 text-slate-400" /> <span>{selectedDriver.phone}</span></div>
                  <div className="flex items-center gap-3 text-sm"><MapPin className="w-4 h-4 text-slate-400" /> <span>{selectedDriver.currentLocation.city}</span></div>
                  <div className="flex items-center gap-3 text-sm"><TruckIcon className="w-4 h-4 text-slate-400" /> <span>License: {selectedDriver.licensePlate}</span></div>
                </div>
                <div className="flex items-center gap-3 pt-3">
                  <button className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" /> Call Driver
                  </button>
                  <button className="flex-1 px-4 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                    <MessageSquare className="w-4 h-4" /> Send SMS
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
