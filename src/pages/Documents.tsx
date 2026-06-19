import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText, Upload, Download, Eye, Image, X,
  Camera, PenTool, CheckCircle, FolderOpen, Search
} from 'lucide-react';
import Header from '../components/Header';

interface Document {
  id: string;
  name: string;
  type: 'pdf' | 'image' | 'signature';
  order: string;
  uploadedBy: string;
  date: string;
  size: string;
}

const documents: Document[] = [
  { id: '1', name: 'BOL-0847.pdf', type: 'pdf', order: 'SD-2024-0847', uploadedBy: 'System', date: '2024-12-15', size: '245 KB' },
  { id: '2', name: 'Insurance-cert.pdf', type: 'pdf', order: 'SD-2024-0847', uploadedBy: 'Mike Johnson', date: '2024-12-15', size: '1.2 MB' },
  { id: '3', name: 'Pickup-photo-front.jpg', type: 'image', order: 'SD-2024-0849', uploadedBy: 'Carlos Mendez', date: '2024-12-10', size: '3.4 MB' },
  { id: '4', name: 'Pickup-photo-rear.jpg', type: 'image', order: 'SD-2024-0849', uploadedBy: 'Carlos Mendez', date: '2024-12-10', size: '3.1 MB' },
  { id: '5', name: 'Delivery-signature.png', type: 'signature', order: 'SD-2024-0849', uploadedBy: 'Ana Martinez', date: '2024-12-14', size: '156 KB' },
  { id: '6', name: 'BOL-0849.pdf', type: 'pdf', order: 'SD-2024-0849', uploadedBy: 'System', date: '2024-12-10', size: '289 KB' },
  { id: '7', name: 'Delivery-receipt.pdf', type: 'pdf', order: 'SD-2024-0849', uploadedBy: 'System', date: '2024-12-14', size: '178 KB' },
  { id: '8', name: 'Vehicle-inspection.pdf', type: 'pdf', order: 'SD-2024-0851', uploadedBy: 'Elena Vasquez', date: '2024-12-14', size: '567 KB' },
  { id: '9', name: 'Damage-photo-1.jpg', type: 'image', order: 'SD-2024-0854', uploadedBy: 'James Thompson', date: '2024-12-08', size: '4.2 MB' },
  { id: '10', name: 'Delivery-signature-2.png', type: 'signature', order: 'SD-2024-0854', uploadedBy: 'Sandra Lee', date: '2024-12-08', size: '134 KB' },
];

const getDocIcon = (type: string) => {
  if (type === 'pdf') return <FileText className="w-5 h-5 text-red-500" />;
  if (type === 'image') return <Image className="w-5 h-5 text-blue-500" />;
  return <PenTool className="w-5 h-5 text-purple-500" />;
};

const getDocColor = (type: string) => {
  if (type === 'pdf') return 'bg-red-50 border-red-100';
  if (type === 'image') return 'bg-blue-50 border-blue-100';
  return 'bg-purple-50 border-purple-100';
};

export default function Documents() {
  const [typeFilter, setTypeFilter] = useState('all');
  const [showUpload, setShowUpload] = useState(false);
  const [showSignature, setShowSignature] = useState(false);

  const filtered = typeFilter === 'all' ? documents : documents.filter(d => d.type === typeFilter);

  return (
    <div>
      <Header title="Documents" subtitle="Manage BOLs, photos, signatures, and more" />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total Files', value: documents.length, icon: FolderOpen, color: 'text-blue-600 bg-blue-50' },
          { label: 'PDFs', value: documents.filter(d => d.type === 'pdf').length, icon: FileText, color: 'text-red-600 bg-red-50' },
          { label: 'Photos', value: documents.filter(d => d.type === 'image').length, icon: Camera, color: 'text-emerald-600 bg-emerald-50' },
          { label: 'Signatures', value: documents.filter(d => d.type === 'signature').length, icon: PenTool, color: 'text-purple-600 bg-purple-50' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * i }}
              className="bg-white rounded-xl p-4 shadow-sm border border-slate-100 flex items-center gap-3"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xl font-bold text-slate-900">{stat.value}</p>
                <p className="text-xs text-slate-500">{stat.label}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Actions Bar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {['all', 'pdf', 'image', 'signature'].map(t => (
          <button
            key={t}
            onClick={() => setTypeFilter(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              typeFilter === t
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
            }`}
          >
            {t === 'all' ? 'All Files' : t === 'pdf' ? 'PDFs' : t === 'image' ? 'Photos' : 'Signatures'}
          </button>
        ))}
        <div className="ml-auto flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input placeholder="Search documents..." className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 w-56" />
          </div>
          <button
            onClick={() => setShowUpload(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/25"
          >
            <Upload className="w-4 h-4" /> Upload
          </button>
          <button
            onClick={() => setShowSignature(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/25"
          >
            <PenTool className="w-4 h-4" /> Capture Signature
          </button>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 * i }}
            whileHover={{ y: -2 }}
            className={`rounded-xl p-4 border shadow-sm cursor-pointer hover:shadow-md transition-all ${getDocColor(doc.type)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm">
                  {getDocIcon(doc.type)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 truncate max-w-[180px]">{doc.name}</p>
                  <p className="text-xs text-slate-500">{doc.size} · {doc.date}</p>
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div>
                <p className="text-xs text-blue-600 font-semibold">{doc.order}</p>
                <p className="text-xs text-slate-400">by {doc.uploadedBy}</p>
              </div>
              <div className="flex items-center gap-1">
                <button className="p-1.5 hover:bg-white/60 rounded-lg transition-colors">
                  <Eye className="w-4 h-4 text-slate-600" />
                </button>
                <button className="p-1.5 hover:bg-white/60 rounded-lg transition-colors">
                  <Download className="w-4 h-4 text-slate-600" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {showUpload && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowUpload(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-900">Upload Document</h2>
                <button onClick={() => setShowUpload(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <div className="border-2 border-dashed border-slate-300 rounded-xl p-12 text-center hover:border-blue-400 transition-colors cursor-pointer">
                <Upload className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                <p className="text-sm font-semibold text-slate-700">Drop files here or click to browse</p>
                <p className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</p>
              </div>
              <div className="mt-4 space-y-3">
                <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none">
                  <option>Select Order</option>
                  <option>SD-2024-0847</option>
                  <option>SD-2024-0848</option>
                  <option>SD-2024-0849</option>
                </select>
                <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none">
                  <option>Document Type</option>
                  <option>Bill of Lading</option>
                  <option>Insurance Certificate</option>
                  <option>Vehicle Photo</option>
                  <option>Inspection Report</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowUpload(false)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600">Cancel</button>
                <button onClick={() => setShowUpload(false)} className="flex-1 px-4 py-2.5 bg-blue-600 text-white rounded-xl text-sm font-semibold hover:bg-blue-700 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Upload
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Signature Capture Modal */}
      <AnimatePresence>
        {showSignature && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowSignature(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-slate-900">Capture Signature</h2>
                <button onClick={() => setShowSignature(false)} className="p-2 hover:bg-slate-100 rounded-lg"><X className="w-5 h-5 text-slate-400" /></button>
              </div>
              <div className="bg-slate-50 rounded-xl border-2 border-slate-200 h-48 flex items-center justify-center cursor-crosshair relative overflow-hidden">
                <div className="text-center text-slate-400">
                  <PenTool className="w-8 h-8 mx-auto mb-2" />
                  <p className="text-sm">Sign here with your mouse or finger</p>
                </div>
                {/* Simulated signature */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" viewBox="0 0 400 200">
                  <path d="M 50 120 C 80 80 120 140 160 100 S 220 60 260 120 S 320 80 350 110" fill="none" stroke="#1e40af" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </div>
              <div className="mt-4 space-y-3">
                <input placeholder="Signer Name" className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none" />
                <select className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500/20 outline-none">
                  <option>Select Order</option>
                  <option>SD-2024-0847</option>
                  <option>SD-2024-0849</option>
                </select>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowSignature(false)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600">Clear</button>
                <button onClick={() => setShowSignature(false)} className="flex-1 px-4 py-2.5 bg-purple-600 text-white rounded-xl text-sm font-semibold hover:bg-purple-700 flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Save Signature
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
