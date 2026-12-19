import React, { useState, useEffect, useRef } from 'react';
import { AlertCircle, MessageCircle, RefreshCw, Copy, Check } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { useSite } from '../../services/siteContent';

/** Shown when an enquiry was not confirmed as saved. Offers WhatsApp, retry and copy. */
export const EnquiryFailure = ({ message, enquiryText, onRetry, isRetrying }) => {
  const { contact } = useSite().sections;
  const [copyState, setCopyState] = useState('idle'); // 'idle', 'copied', 'failed'
  const panelRef = useRef(null);

  // The submit button can be a screen below this panel on phones, so bring it into view
  useEffect(() => {
    if (!isRetrying) panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, [isRetrying]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(enquiryText);
      setCopyState('copied');
    } catch {
      setCopyState('failed');
    }
  };

  return (
    <div ref={panelRef} role="alert" className="mb-6 p-5 bg-rose-50 border border-rose-200 rounded-xl space-y-4">
      <div className="flex items-start gap-3 text-rose-800 text-sm">
        <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="font-semibold">{message}</p>
          <p>Everything you entered is still here.</p>
        </div>
      </div>

      <a
        href={buildWhatsAppUrl(enquiryText)}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-sm transition-colors"
      >
        <MessageCircle size={18} />
        <span>Send This Enquiry on WhatsApp</span>
      </a>
      <p className="text-xs text-charcoal/70">
        WhatsApp opens with your details filled in. We receive them only after you press send there.
      </p>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-forest text-forest bg-white text-sm font-semibold hover:bg-ivory disabled:opacity-50"
        >
          <RefreshCw size={16} className={isRetrying ? 'animate-spin' : ''} />
          <span>{isRetrying ? 'Trying Again...' : 'Try Again'}</span>
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-neutral-border text-charcoal bg-white text-sm font-medium hover:bg-ivory"
        >
          {copyState === 'copied' ? <Check size={16} /> : <Copy size={16} />}
          <span>{copyState === 'copied' ? 'Details Copied' : 'Copy My Details'}</span>
        </button>
      </div>
      {copyState === 'failed' && (
        <p className="text-xs text-rose-800">Copying is blocked in this browser. Please use WhatsApp or call us.</p>
      )}

      <p className="text-xs text-charcoal/70">
        You can also call{' '}
        <a href={`tel:+${contact.phoneRaw}`} className="font-semibold text-forest underline">{contact.phoneDisplay}</a>
        {' '}or email{' '}
        <a href={`mailto:${contact.email}`} className="font-semibold text-forest underline break-all">{contact.email}</a>.
      </p>
    </div>
  );
};

export default EnquiryFailure;
