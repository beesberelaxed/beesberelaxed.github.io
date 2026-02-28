import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface VersionDialogProps {
  version: string;
  onClose: () => void;
}

export const VersionDialog: React.FC<VersionDialogProps> = ({ version, onClose }) => {
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        ></motion.div>

        <motion.div
          initial={{ scale: 0.7, opacity: 0, y: 50 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.7, opacity: 0, y: 50 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          className="relative bg-white rounded-2xl shadow-xl p-8 max-w-sm w-full text-center border-4 border-brand-900"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 transition-colors"
          >
            <X size={24} />
          </button>

          <h2 className="text-2xl font-bold text-brand-900 mb-2">Update Successful!</h2>
          <p className="text-slate-600 mb-4">Now running version <span className="font-bold text-brand-800">{version}</span></p>
          
          <div className="bg-slate-100 p-4 rounded-lg">
            <p className="text-sm text-slate-800 font-semibold">Created By Lioncourt</p>
            <p className="text-xs text-slate-500">@ GBranch-UK</p>
          </div>

          <button
            onClick={onClose}
            className="mt-6 w-full bg-brand-900 hover:bg-brand-800 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105"
          >
            Continue to Site
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
