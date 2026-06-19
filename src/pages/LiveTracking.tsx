import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Truck, Clock, Navigation, Signal, Phone, Route } from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import { drivers, orders } from '../data/dummyData';

const activeDrivers = drivers.filter(d => d.status === 'on_route');
const transitOrders = orders.filter(o => o.status === 'in_transit' || o.status === 'picked_up');

export default function LiveTracking() {
  const [selectedDriverId, setSelectedDriverId] = useState(activeDrivers[0]?.id || '');
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulseIndex(prev => (prev + 1) % activeDrivers.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // selectedDriverId is used for highlighting
  void selectedDriverId;

  return (
    <div>
      <Header title="Live Tracking" subtitle="Real-time GPS tracking of all active drivers" />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map placeholder */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl overflow-hidden shadow-xl relative"
            style={{ height: '600px' }}
          >
            {/* Simulated Map */}
            <div className="absolute inset-0 opacity-20">
              <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#64748b" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />
              </svg>
            </div>
            
            {/* Map label */}
            <div className="absolute top-4 left-4 dark-glass rounded-xl px-4 py-2 text-white">
              <div className="flex items-center gap-2">
                <Signal className="w-4 h-4 text-emerald-400 animate-pulse" />
                <span className="text-sm font-medium">Live GPS Feed</span>
                <span className="text-xs text-slate-400">• {activeDrivers.length} active</span>
              </div>
            </div>

            {/* Simulated driver markers */}
            {activeDrivers.map((driver, i) => {
              const positions = [
                { top: '25%', left: '55%' },
                { top: '45%', left: '35%' },
                { top: '60%', left: '70%' },
                { top: '35%', left: '75%' },
              ];
              const pos = positions[i % positions.length];
              const isSelected = driver.id === selectedDriverId;
              const isPulsing = i === pulseIndex;
              
              return (
                <motion.div
                  key={driver.id}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 * i, type: 'spring' }}
                  className="absolute cursor-pointer"
                  style={{ top: pos.top, left: pos.left }}
                  onClick={() => setSelectedDriverId(driver.id)}
                >
                  {isPulsing && (
                    <div className="absolute -inset-4 rounded-full bg-blue-500/20 animate-ping" />
                  )}
                  <div className={`relative w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold text-white transition-all ${
                    isSelected 
                      ? 'bg-blue-600 ring-4 ring-blue-400/30 scale-125 shadow-lg shadow-blue-500/40' 
                      : 'bg-blue-500 hover:scale-110'
                  }`}>
                    {driver.avatar}
                    <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-slate-800" />
                  </div>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="absolute top-full mt-2 left-1/2 -translate-x-1/2 dark-glass rounded-lg px-3 py-2 whitespace-nowrap"
                    >
                      <p className="text-xs font-semibold text-white">{driver.name}</p>
                      <p className="text-[10px] text-slate-300">{driver.currentLocation.city}</p>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}

            {/* Route lines (decorative) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
              <motion.line
                x1="55%" y1="25%" x2="35%" y2="45%"
                stroke="#3b82f6" strokeWidth="2" strokeDasharray="8 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 2 }}
              />
              <motion.line
                x1="35%" y1="45%" x2="70%" y2="60%"
                stroke="#10b981" strokeWidth="2" strokeDasharray="8 4"
                initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
                transition={{ duration: 2, delay: 0.5 }}
              />
            </svg>

            {/* Legend */}
            <div className="absolute bottom-4 right-4 dark-glass rounded-xl px-4 py-3 space-y-2">
              <div className="flex items-center gap-2 text-xs text-white">
                <div className="w-3 h-3 bg-blue-500 rounded-full" /> On Route
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <div className="w-3 h-3 bg-emerald-400 rounded-full" /> Online
              </div>
              <div className="flex items-center gap-2 text-xs text-white">
                <div className="w-3 h-3 bg-slate-400 rounded-full" /> Offline
              </div>
            </div>
          </motion.div>
        </div>

        {/* Side Panel */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" /> Active Drivers
            </h3>
            <div className="space-y-3">
              {activeDrivers.map((driver, i) => (
                <motion.div
                  key={driver.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 * i }}
                  onClick={() => setSelectedDriverId(driver.id)}
                  className={`p-3 rounded-xl cursor-pointer transition-all ${
                    driver.id === selectedDriverId ? 'bg-blue-50 border border-blue-200' : 'hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                      {driver.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-900">{driver.name}</p>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" /> {driver.currentLocation.city}
                      </div>
                    </div>
                    <StatusBadge status={driver.status} />
                  </div>
                  <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Route className="w-3 h-3" /> {driver.activeOrders} orders</span>
                    <span className="flex items-center gap-1"><Navigation className="w-3 h-3" /> Moving</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Active Shipments */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Navigation className="w-5 h-5 text-emerald-600" /> Active Shipments
            </h3>
            <div className="space-y-3">
              {transitOrders.slice(0, 3).map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.15 * i }}
                  className="p-3 bg-slate-50 rounded-xl"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-blue-600">{order.orderNumber}</span>
                    <StatusBadge status={order.status} />
                  </div>
                  <p className="text-xs text-slate-600">{order.vehicle.year} {order.vehicle.make} {order.vehicle.model}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <MapPin className="w-3 h-3" />
                    {order.pickup.city} → {order.delivery.city}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <Clock className="w-3 h-3" />
                    ETA: {order.delivery.date}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-3">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2.5 text-sm text-left bg-blue-50 text-blue-700 rounded-xl hover:bg-blue-100 transition-colors flex items-center gap-2 font-medium">
                <Phone className="w-4 h-4" /> Contact Selected Driver
              </button>
              <button className="w-full px-4 py-2.5 text-sm text-left bg-emerald-50 text-emerald-700 rounded-xl hover:bg-emerald-100 transition-colors flex items-center gap-2 font-medium">
                <Signal className="w-4 h-4" /> Request Location Update
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
