import { motion } from 'framer-motion';

const statusConfig: Record<string, { label: string; bg: string; text: string; dot: string }> = {
  pending: { label: 'Pending', bg: 'bg-slate-100', text: 'text-slate-700', dot: 'bg-slate-400' },
  assigned: { label: 'Assigned', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
  picked_up: { label: 'Picked Up', bg: 'bg-purple-50', text: 'text-purple-700', dot: 'bg-purple-400' },
  in_transit: { label: 'In Transit', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  delivered: { label: 'Delivered', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
  available: { label: 'Available', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  on_route: { label: 'On Route', bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
  offline: { label: 'Offline', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  active: { label: 'Active', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  inactive: { label: 'Inactive', bg: 'bg-slate-100', text: 'text-slate-600', dot: 'bg-slate-400' },
  paid: { label: 'Paid', bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
  processing: { label: 'Processing', bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-400' },
  failed: { label: 'Failed', bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
};

export default function StatusBadge({ status }: { status: string }) {
  const config = statusConfig[status] || statusConfig.pending;
  return (
    <motion.span
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${config.dot} ${status === 'in_transit' || status === 'on_route' ? 'animate-pulse' : ''}`} />
      {config.label}
    </motion.span>
  );
}
