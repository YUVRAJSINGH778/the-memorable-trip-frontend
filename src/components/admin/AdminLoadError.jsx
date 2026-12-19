import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

/** Shown when admin data could not be loaded, so an outage never looks like real or empty data. */
export const AdminLoadError = ({ title, message, onRetry }) => (
  <div role="alert" className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-rose-800 text-sm">
    <div className="flex items-start gap-3">
      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
      <div>
        <p className="font-semibold">{title}</p>
        <p className="text-xs mt-0.5">{message}</p>
      </div>
    </div>
    <button
      type="button"
      onClick={onRetry}
      className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-rose-300 bg-white text-xs font-semibold hover:bg-rose-100 shrink-0"
    >
      <RefreshCw size={14} /> Try Again
    </button>
  </div>
);

export default AdminLoadError;
