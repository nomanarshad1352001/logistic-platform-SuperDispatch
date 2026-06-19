import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Phone, Navigation, Camera, PenTool, CheckCircle,
  Package, Clock, DollarSign, ChevronRight, Upload,
  AlertCircle, Star, Fuel, Route
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';

const driverOrders = [
  {
    id: '1',
    orderNumber: 'SD-2024-0847',
    status: 'in_transit',
    vehicle: '2024 Tesla Model Y - Pearl White',
    pickup: { address: '1200 S Figueroa St', city: 'Los Angeles, CA', date: 'Dec 15, 2024', completed: true },
    delivery: { address: '500 W 2nd St', city: 'Austin, TX', date: 'Dec 19, 2024', completed: false },
    distance: '1,377 mi',
    remaining: '482 mi',
    pay: 1100,
    customer: 'AutoMax Dealership',
    customerPhone: '(555) 123-4567',
  },
  {
    id: '2',
    orderNumber: 'SD-2024-0852',
    status: 'picked_up',
    vehicle: '2024 Chevrolet Corvette Z06 - Torch Red',
    pickup: { address: '1 Infinite Loop', city: 'Cupertino, CA', date: 'Dec 14, 2024', completed: true },
    delivery: { address: '3500 Las Vegas Blvd', city: 'Las Vegas, NV', date: 'Dec 17, 2024', completed: false },
    distance: '420 mi',
    remaining: '215 mi',
    pay: 580,
    customer: 'Sunrise Auto Mall',
    customerPhone: '(555) 444-5555',
  },
];

export default function DriverPortal() {
  const [activeTab, setActiveTab] = useState<'active' | 'history' | 'earnings'>('active');
  const [selectedOrder, setSelectedOrder] = useState<string | null>(null);
  const [showPhotoUpload, setShowPhotoUpload] = useState(false);
  const [showSignature, setShowSignature] = useState(false);

  return (
    <div className="max-w-md mx-auto">
      {/* Mobile Header */}
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-5 mb-6 text-white shadow-xl shadow-blue-500/20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center text-lg font-bold">MR</div>
          <div>
            <h2 className="text-lg font-bold">Marcus Rivera</h2>
            <p className="text-blue-200 text-sm">Open 8-car hauler · TX-4829-HK</p>
          </div>
          <div className="ml-auto">
            <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold">2</p>
            <p className="text-[11px] text-blue-200">Active</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold">342</p>
            <p className="text-[11px] text-blue-200">Total Trips</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-xl font-bold">4.9</p>
            <p className="text-[11px] text-blue-200">Rating</p>
          </div>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 rounded-xl p-1 mb-6">
        {(['active', 'history', 'earnings'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Active Orders */}
      {activeTab === 'active' && (
        <div className="space-y-4">
          {/* GPS Status Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center gap-3"
          >
            <Navigation className="w-5 h-5 text-emerald-600 animate-pulse" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-emerald-800">GPS Active</p>
              <p className="text-xs text-emerald-600">Location sharing enabled · Last update: 2s ago</p>
            </div>
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          </motion.div>

          {driverOrders.map((order, i) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
            >
              <div
                className="p-4 cursor-pointer"
                onClick={() => setSelectedOrder(selectedOrder === order.id ? null : order.id)}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-blue-600">{order.orderNumber}</span>
                  <StatusBadge status={order.status} />
                </div>
                <p className="text-sm font-medium text-slate-900 mb-2">{order.vehicle}</p>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-1">
                  <div className={`w-2.5 h-2.5 rounded-full ${order.pickup.completed ? 'bg-emerald-500' : 'bg-slate-300'}`} />
                  <span className={order.pickup.completed ? 'line-through text-slate-400' : ''}>{order.pickup.city}</span>
                </div>
                <div className="ml-1 h-4 border-l-2 border-dashed border-slate-200" />
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <div className={`w-2.5 h-2.5 rounded-full ${order.delivery.completed ? 'bg-emerald-500' : 'bg-red-400'}`} />
                  <span>{order.delivery.city}</span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center gap-3 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><Route className="w-3 h-3" /> {order.remaining} left</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> ETA {order.delivery.date}</span>
                  </div>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${selectedOrder === order.id ? 'rotate-90' : ''}`} />
                </div>
              </div>

              {/* Expanded Actions */}
              <AnimatePresence>
                {selectedOrder === order.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-slate-100 overflow-hidden"
                  >
                    <div className="p-4 space-y-3">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-blue-50 rounded-xl p-3 text-center">
                          <DollarSign className="w-5 h-5 text-blue-600 mx-auto" />
                          <p className="text-lg font-bold text-slate-900 mt-1">${order.pay}</p>
                          <p className="text-xs text-slate-500">Pay</p>
                        </div>
                        <div className="bg-amber-50 rounded-xl p-3 text-center">
                          <Fuel className="w-5 h-5 text-amber-600 mx-auto" />
                          <p className="text-lg font-bold text-slate-900 mt-1">{order.distance}</p>
                          <p className="text-xs text-slate-500">Total Distance</p>
                        </div>
                      </div>

                      <div className="bg-slate-50 rounded-xl p-3">
                        <p className="text-xs text-slate-500 mb-1">Customer</p>
                        <p className="text-sm font-semibold">{order.customer}</p>
                        <button className="flex items-center gap-1.5 text-sm text-blue-600 font-medium mt-1">
                          <Phone className="w-3.5 h-3.5" /> {order.customerPhone}
                        </button>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => setShowPhotoUpload(true)}
                          className="flex items-center justify-center gap-2 py-2.5 bg-blue-50 text-blue-700 rounded-xl text-sm font-semibold hover:bg-blue-100"
                        >
                          <Camera className="w-4 h-4" /> Photo
                        </button>
                        <button
                          onClick={() => setShowSignature(true)}
                          className="flex items-center justify-center gap-2 py-2.5 bg-purple-50 text-purple-700 rounded-xl text-sm font-semibold hover:bg-purple-100"
                        >
                          <PenTool className="w-4 h-4" /> Sign
                        </button>
                      </div>
                      
                      <button className="w-full py-3 bg-emerald-600 text-white rounded-xl text-sm font-bold hover:bg-emerald-700 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/25 transition-all">
                        <CheckCircle className="w-4 h-4" /> 
                        {order.status === 'picked_up' ? 'Mark In Transit' : 'Mark Delivered'}
                      </button>

                      <button className="w-full py-2.5 bg-amber-50 text-amber-700 rounded-xl text-sm font-semibold hover:bg-amber-100 flex items-center justify-center gap-2">
                        <AlertCircle className="w-4 h-4" /> Report Issue
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      )}

      {/* History Tab */}
      {activeTab === 'history' && (
        <div className="space-y-3">
          {[
            { order: 'SD-2024-0849', vehicle: '2024 Ford F-150 Lightning', route: 'Detroit → Miami', date: 'Dec 14', pay: 1300 },
            { order: 'SD-2024-0840', vehicle: '2023 Honda Civic Type R', route: 'Dallas → Phoenix', date: 'Dec 10', pay: 680 },
            { order: 'SD-2024-0835', vehicle: '2024 Rivian R1T', route: 'Seattle → Denver', date: 'Dec 6', pay: 950 },
            { order: 'SD-2024-0828', vehicle: '2023 Lexus RX 500h', route: 'Chicago → Atlanta', date: 'Dec 2', pay: 870 },
          ].map((item, i) => (
            <motion.div
              key={item.order}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{item.vehicle}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span>{item.order}</span>
                  <span>·</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.route}</span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-emerald-600">${item.pay}</p>
                <p className="text-xs text-slate-400">{item.date}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Earnings Tab */}
      {activeTab === 'earnings' && (
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white shadow-xl"
          >
            <p className="text-emerald-100 text-sm">Total Earnings</p>
            <p className="text-3xl font-bold mt-1">$48,750</p>
            <p className="text-emerald-200 text-sm mt-1">Since March 2023</p>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-white/15 rounded-xl p-3">
                <p className="text-lg font-bold">$5,860</p>
                <p className="text-xs text-emerald-200">This Month</p>
              </div>
              <div className="bg-white/15 rounded-xl p-3">
                <p className="text-lg font-bold">$1,680</p>
                <p className="text-xs text-emerald-200">This Week</p>
              </div>
            </div>
          </motion.div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-3">Recent Payments</h3>
            <div className="space-y-3">
              {[
                { date: 'Dec 15', amount: 1100, order: 'SD-2024-0847', status: 'processing' },
                { date: 'Dec 14', amount: 1300, order: 'SD-2024-0849', status: 'paid' },
                { date: 'Dec 10', amount: 680, order: 'SD-2024-0840', status: 'paid' },
                { date: 'Dec 6', amount: 950, order: 'SD-2024-0835', status: 'paid' },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{p.order}</p>
                    <p className="text-xs text-slate-500">{p.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-slate-900">${p.amount}</p>
                    <StatusBadge status={p.status} />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-900 mb-3">Performance Stats</h3>
            <div className="space-y-3">
              {[
                { label: 'On-Time Delivery', value: '98%', icon: Clock },
                { label: 'Customer Rating', value: '4.9/5', icon: Star },
                { label: 'Completed Trips', value: '342', icon: Package },
                { label: 'Total Distance', value: '127,450 mi', icon: Route },
              ].map((stat, i) => {
                const Icon = stat.icon;
                return (
                  <div key={i} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl">
                    <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Icon className="w-4 h-4 text-blue-600" />
                    </div>
                    <span className="text-sm text-slate-600 flex-1">{stat.label}</span>
                    <span className="text-sm font-bold text-slate-900">{stat.value}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Photo Upload Modal */}
      <AnimatePresence>
        {showPhotoUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center"
            onClick={() => setShowPhotoUpload(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white rounded-t-3xl w-full max-w-md p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
              <h3 className="text-lg font-bold text-slate-900 mb-4">Upload Vehicle Photos</h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <button className="aspect-square bg-blue-50 rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-blue-200 hover:bg-blue-100 transition-colors">
                  <Camera className="w-8 h-8 text-blue-500" />
                  <span className="text-sm font-medium text-blue-700">Take Photo</span>
                </button>
                <button className="aspect-square bg-slate-50 rounded-xl flex flex-col items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:bg-slate-100 transition-colors">
                  <Upload className="w-8 h-8 text-slate-400" />
                  <span className="text-sm font-medium text-slate-600">Gallery</span>
                </button>
              </div>
              <div className="space-y-2 text-xs text-slate-500 mb-4">
                <p>• Front, rear, left, right sides of vehicle</p>
                <p>• Any pre-existing damage</p>
                <p>• Odometer reading</p>
              </div>
              <button onClick={() => setShowPhotoUpload(false)} className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold">Done</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Signature Modal */}
      <AnimatePresence>
        {showSignature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end justify-center"
            onClick={() => setShowSignature(false)}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="bg-white rounded-t-3xl w-full max-w-md p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-slate-200 rounded-full mx-auto mb-6" />
              <h3 className="text-lg font-bold text-slate-900 mb-4">Digital Signature</h3>
              <div className="bg-slate-50 rounded-xl border-2 border-slate-200 h-40 flex items-center justify-center mb-4 relative cursor-crosshair">
                <PenTool className="w-8 h-8 text-slate-300" />
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" viewBox="0 0 400 160">
                  <path d="M 40 100 C 70 60 110 120 150 80 S 210 50 250 100 S 310 70 350 90" fill="none" stroke="#1e40af" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <input placeholder="Print name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm mb-3 outline-none focus:ring-2 focus:ring-blue-500/20" />
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => setShowSignature(false)} className="py-3 border border-slate-200 rounded-xl font-semibold text-sm text-slate-600">Clear</button>
                <button onClick={() => setShowSignature(false)} className="py-3 bg-purple-600 text-white rounded-xl font-semibold text-sm">Save</button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
