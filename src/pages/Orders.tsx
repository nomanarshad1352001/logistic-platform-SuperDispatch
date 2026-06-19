import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Package, MapPin, Calendar, User, Phone, FileText,
  ChevronDown, Filter, Download, Eye, X, Car, DollarSign,
  CheckCircle, Truck as TruckIcon
} from 'lucide-react';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import { orders, Order } from '../data/dummyData';

const statusFilters = ['all', 'pending', 'assigned', 'picked_up', 'in_transit', 'delivered'];

export default function Orders() {
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const filtered = filter === 'all' ? orders : orders.filter(o => o.status === filter);

  return (
    <div>
      <Header title="Orders" subtitle={`${orders.length} total orders`} onCreateOrder={() => setShowCreateModal(true)} />

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center gap-3 mb-6"
      >
        {statusFilters.map(s => (
          <button
            key={s}
            onClick={() => setFilter(s)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              filter === s
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {s === 'all' ? 'All Orders' : s.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
            {s !== 'all' && (
              <span className="ml-1.5 text-xs opacity-70">
                ({orders.filter(o => o.status === s).length})
              </span>
            )}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
            <Filter className="w-4 h-4" /> More Filters
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600 hover:bg-slate-50">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </motion.div>

      {/* Orders Table */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50/80">
              <tr>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">
                  <div className="flex items-center gap-1 cursor-pointer hover:text-slate-700">Order <ChevronDown className="w-3 h-3" /></div>
                </th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Vehicle</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Route</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Driver</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Status</th>
                <th className="text-left text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Dates</th>
                <th className="text-right text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Price</th>
                <th className="text-center text-xs font-semibold text-slate-500 uppercase tracking-wider px-6 py-3.5">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order, i) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="border-b border-slate-50 hover:bg-blue-50/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <span className="font-semibold text-sm text-blue-600 cursor-pointer hover:text-blue-700">{order.orderNumber}</span>
                    <p className="text-xs text-slate-500 mt-0.5">{order.customer}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
                        <Car className="w-4 h-4 text-slate-600" />
                      </div>
                      <div>
                        <span className="text-sm text-slate-700 font-medium">{order.vehicle.year} {order.vehicle.make}</span>
                        <p className="text-xs text-slate-500">{order.vehicle.model} · {order.vehicle.color}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1 text-xs text-slate-600">
                        <div className="w-2 h-2 bg-emerald-400 rounded-full" />
                        {order.pickup.city}, {order.pickup.state}
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-600">
                        <div className="w-2 h-2 bg-red-400 rounded-full" />
                        {order.delivery.city}, {order.delivery.state}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    {order.driver ? (
                      <span className="text-sm text-slate-700">{order.driver}</span>
                    ) : (
                      <span className="text-sm text-slate-400 italic">Unassigned</span>
                    )}
                  </td>
                  <td className="px-6 py-4"><StatusBadge status={order.status} /></td>
                  <td className="px-6 py-4">
                    <div className="text-xs text-slate-500">
                      <div className="flex items-center gap-1"><Calendar className="w-3 h-3" /> P: {order.pickup.date}</div>
                      <div className="flex items-center gap-1 mt-0.5"><Calendar className="w-3 h-3" /> D: {order.delivery.date}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="font-bold text-sm text-slate-900">${order.price.toLocaleString()}</span>
                    <p className="text-xs text-slate-400">Pay: ${order.carrierPay.toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="p-2 hover:bg-blue-100 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4 text-blue-600" />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedOrder(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="sticky top-0 bg-white border-b border-slate-100 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">{selectedOrder.orderNumber}</h2>
                  <p className="text-sm text-slate-500">{selectedOrder.customer}</p>
                </div>
                <div className="flex items-center gap-3">
                  <StatusBadge status={selectedOrder.status} />
                  <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-slate-100 rounded-lg">
                    <X className="w-5 h-5 text-slate-400" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                {/* Vehicle Info */}
                <div className="bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-xl p-5">
                  <h3 className="font-semibold text-slate-900 flex items-center gap-2 mb-3">
                    <Car className="w-5 h-5 text-blue-600" /> Vehicle Details
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div><p className="text-xs text-slate-500">Vehicle</p><p className="text-sm font-medium">{selectedOrder.vehicle.year} {selectedOrder.vehicle.make} {selectedOrder.vehicle.model}</p></div>
                    <div><p className="text-xs text-slate-500">Color</p><p className="text-sm font-medium">{selectedOrder.vehicle.color}</p></div>
                    <div><p className="text-xs text-slate-500">Type</p><p className="text-sm font-medium">{selectedOrder.vehicle.type}</p></div>
                    <div className="col-span-2"><p className="text-xs text-slate-500">VIN</p><p className="text-sm font-mono font-medium">{selectedOrder.vehicle.vin}</p></div>
                  </div>
                </div>

                {/* Route */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-emerald-50/50 rounded-xl p-5 border border-emerald-100">
                    <h4 className="font-semibold text-emerald-800 flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4" /> Pickup
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p className="font-medium">{selectedOrder.pickup.address}</p>
                      <p className="text-slate-600">{selectedOrder.pickup.city}, {selectedOrder.pickup.state} {selectedOrder.pickup.zip}</p>
                      <div className="flex items-center gap-2 text-slate-500"><Calendar className="w-3.5 h-3.5" /> {selectedOrder.pickup.date}</div>
                      <div className="flex items-center gap-2 text-slate-500"><User className="w-3.5 h-3.5" /> {selectedOrder.pickup.contact}</div>
                      <div className="flex items-center gap-2 text-slate-500"><Phone className="w-3.5 h-3.5" /> {selectedOrder.pickup.phone}</div>
                    </div>
                  </div>
                  <div className="bg-red-50/50 rounded-xl p-5 border border-red-100">
                    <h4 className="font-semibold text-red-800 flex items-center gap-2 mb-3">
                      <MapPin className="w-4 h-4" /> Delivery
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p className="font-medium">{selectedOrder.delivery.address}</p>
                      <p className="text-slate-600">{selectedOrder.delivery.city}, {selectedOrder.delivery.state} {selectedOrder.delivery.zip}</p>
                      <div className="flex items-center gap-2 text-slate-500"><Calendar className="w-3.5 h-3.5" /> {selectedOrder.delivery.date}</div>
                      <div className="flex items-center gap-2 text-slate-500"><User className="w-3.5 h-3.5" /> {selectedOrder.delivery.contact}</div>
                      <div className="flex items-center gap-2 text-slate-500"><Phone className="w-3.5 h-3.5" /> {selectedOrder.delivery.phone}</div>
                    </div>
                  </div>
                </div>

                {/* Pricing & Driver */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-blue-50/50 rounded-xl p-5 border border-blue-100 text-center">
                    <DollarSign className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-slate-900">${selectedOrder.price.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Order Price</p>
                  </div>
                  <div className="bg-purple-50/50 rounded-xl p-5 border border-purple-100 text-center">
                    <TruckIcon className="w-6 h-6 text-purple-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-slate-900">${selectedOrder.carrierPay.toLocaleString()}</p>
                    <p className="text-xs text-slate-500">Carrier Pay</p>
                  </div>
                  <div className="bg-amber-50/50 rounded-xl p-5 border border-amber-100 text-center">
                    <MapPin className="w-6 h-6 text-amber-600 mx-auto mb-1" />
                    <p className="text-2xl font-bold text-slate-900">{selectedOrder.distance.toLocaleString()} mi</p>
                    <p className="text-xs text-slate-500">Distance</p>
                  </div>
                </div>

                {/* Driver & Documents */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-5">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 mb-3">
                      <User className="w-4 h-4 text-blue-600" /> Assigned Driver
                    </h4>
                    {selectedOrder.driver ? (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {selectedOrder.driver.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p className="font-medium text-sm">{selectedOrder.driver}</p>
                          <p className="text-xs text-slate-500">{selectedOrder.driverPhone}</p>
                        </div>
                      </div>
                    ) : (
                      <p className="text-sm text-slate-400 italic">No driver assigned yet</p>
                    )}
                  </div>
                  <div className="bg-slate-50 rounded-xl p-5">
                    <h4 className="font-semibold text-slate-900 flex items-center gap-2 mb-3">
                      <FileText className="w-4 h-4 text-blue-600" /> Documents ({selectedOrder.documents.length})
                    </h4>
                    <div className="space-y-2">
                      {selectedOrder.documents.map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 cursor-pointer">
                          <FileText className="w-4 h-4" />
                          {doc}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Notes */}
                {selectedOrder.notes && (
                  <div className="bg-amber-50/50 rounded-xl p-5 border border-amber-100">
                    <h4 className="font-semibold text-amber-800 mb-2">Notes</h4>
                    <p className="text-sm text-slate-700">{selectedOrder.notes}</p>
                  </div>
                )}

                {/* Timeline */}
                <div className="bg-slate-50 rounded-xl p-5">
                  <h4 className="font-semibold text-slate-900 mb-4">Order Timeline</h4>
                  <div className="space-y-4">
                    {[
                      { label: 'Order Created', time: selectedOrder.createdAt, done: true, icon: Package },
                      { label: 'Driver Assigned', time: selectedOrder.driver ? selectedOrder.updatedAt : '', done: !!selectedOrder.driver, icon: User },
                      { label: 'Vehicle Picked Up', time: ['picked_up', 'in_transit', 'delivered'].includes(selectedOrder.status) ? selectedOrder.pickup.date : '', done: ['picked_up', 'in_transit', 'delivered'].includes(selectedOrder.status), icon: TruckIcon },
                      { label: 'In Transit', time: ['in_transit', 'delivered'].includes(selectedOrder.status) ? '' : '', done: ['in_transit', 'delivered'].includes(selectedOrder.status), icon: MapPin },
                      { label: 'Delivered', time: selectedOrder.status === 'delivered' ? selectedOrder.delivery.date : '', done: selectedOrder.status === 'delivered', icon: CheckCircle },
                    ].map((step, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                          step.done ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-200 text-slate-400'
                        }`}>
                          <step.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className={`text-sm font-medium ${step.done ? 'text-slate-900' : 'text-slate-400'}`}>{step.label}</p>
                          {step.time && <p className="text-xs text-slate-500">{step.time}</p>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Order Modal */}
      <AnimatePresence>
        {showCreateModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowCreateModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Create New Order</h2>
                <button onClick={() => setShowCreateModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                  <X className="w-5 h-5 text-slate-400" />
                </button>
              </div>
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><User className="w-4 h-4" /> Customer Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Customer Name" className="col-span-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Email" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Phone" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><Car className="w-4 h-4" /> Vehicle Details</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <input placeholder="Year" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Make" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Model" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="VIN" className="col-span-2 px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Color" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><MapPin className="w-4 h-4 text-emerald-500" /> Pickup Location</h3>
                    <div className="space-y-3">
                      <input placeholder="Address" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                      <div className="grid grid-cols-3 gap-2">
                        <input placeholder="City" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                        <input placeholder="State" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                        <input placeholder="ZIP" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                      </div>
                      <input type="date" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><MapPin className="w-4 h-4 text-red-500" /> Delivery Location</h3>
                    <div className="space-y-3">
                      <input placeholder="Address" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                      <div className="grid grid-cols-3 gap-2">
                        <input placeholder="City" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                        <input placeholder="State" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                        <input placeholder="ZIP" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                      </div>
                      <input type="date" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2"><DollarSign className="w-4 h-4" /> Pricing</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="Order Price ($)" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                    <input placeholder="Carrier Pay ($)" className="px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none" />
                  </div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-700 mb-3">Notes</h3>
                  <textarea placeholder="Special instructions..." rows={3} className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none resize-none" />
                </div>
                <div className="flex items-center gap-3 pt-2">
                  <button onClick={() => setShowCreateModal(false)} className="flex-1 px-4 py-3 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button onClick={() => setShowCreateModal(false)} className="flex-1 px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl text-sm font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-500/25">Create Order</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
