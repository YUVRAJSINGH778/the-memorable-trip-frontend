import React, { useEffect, useState } from 'react';
import { Loader2, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

const EXPLAIN_AFTER = 4_000;
const OFFER_WHATSAPP_AFTER = 12_000;

/** Shown while an enquiry is on its way. The server can need up to a minute to wake, so a long wait is explained. */
export const SendingNotice = ({ enquiryText }) => {
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const timers = [setTimeout(() => setStage(1), EXPLAIN_AFTER), setTimeout(() => setStage(2), OFFER_WHATSAPP_AFTER)];
    // The browser asks before the page is closed while the enquiry is still unconfirmed
    const warn = (event) => { event.preventDefault(); event.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener('beforeunload', warn);
    };
  }, []);

  return (
    <div className="mt-6 p-4 bg-ivory border border-gold/40 rounded-xl text-sm text-charcoal space-y-3">
      <div role="status" className="flex items-start gap-3">
        <Loader2 className="w-5 h-5 shrink-0 animate-spin text-forest" aria-hidden="true" />
        <p>
          {stage === 0
            ? 'Sending your enquiry…'
            : 'Still sending. Our server can take up to a minute to start. Please keep this page open; you will see a reference number once your enquiry is saved.'}
        </p>
      </div>
      {stage === 2 && (
        <a href={buildWhatsAppUrl(enquiryText)} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-forest underline">
          <MessageCircle size={16} aria-hidden="true" /> Prefer not to wait? Send it on WhatsApp
        </a>
      )}
    </div>
  );
};

export default SendingNotice;
