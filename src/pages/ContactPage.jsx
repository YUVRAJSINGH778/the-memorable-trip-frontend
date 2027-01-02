import React, { useState, useEffect } from 'react';
import { enquiryStart, trackLead } from '../analytics/analytics';
import { Building2, Mail, Phone, MapPin, MessageCircle, Clock, Send, CheckCircle } from 'lucide-react';
import enquiryService from '../services/enquiryService';
import { buildWhatsAppUrl, getGeneralTripMessage, getEnquiryFallbackMessage } from '../utils/whatsapp';
import { saveDraft, loadDraft, clearDraft } from '../utils/enquiryDraft';
import EnquiryFailure from '../components/enquiries/EnquiryFailure';
import ContentSections from '../components/common/ContentSections';
import { CONTACT_SECTIONS } from '../data/pageSeo';
import SendingNotice from '../components/enquiries/SendingNotice';
import SpamTrap from '../components/enquiries/SpamTrap';
import { useSite } from '../services/siteContent';

/** Shown only once the owner has filled them in. */
const OFFICIAL = [['legalName', 'Registered business name'], ['address', 'Business address'], ['gstNumber', 'GST number'], ['tourismRegistration', 'Tourism registration']];

const DRAFT_KEY = 'contact';
const EMPTY_FORM = { name: '', email: '', phone: '', message: '', website: '' };

export const ContactPage = () => {
  const { contact, contactPage: page } = useSite().sections;
  const [start] = useState(enquiryStart);
  const [draft] = useState(() => loadDraft(DRAFT_KEY));
  const [formData, setFormData] = useState({ ...EMPTY_FORM, ...draft });
  // Once a submission has failed, keep the saved copy in step with later edits
  const [keepDraft, setKeepDraft] = useState(Boolean(draft));
  useEffect(() => {
    if (keepDraft) saveDraft(DRAFT_KEY, formData);
  }, [keepDraft, formData]);
  const [status, setStatus] = useState({ submitting: false, success: false, error: null, reference: null });

  useEffect(() => { enquiryService.wakeServer(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ submitting: false, success: false, error: 'Please complete all required fields.' });
      return;
    }

    setStatus(prev => ({ ...prev, submitting: true }));
    // Kept from the moment of sending, so a reload while waiting loses nothing
    setKeepDraft(true);
    try {
      const saved = await enquiryService.submitEnquiry({
        customerName: formData.name,
        email: formData.email,
        phone: formData.phone,
        specialRequests: formData.message,
        preferredDestinations: 'General Contact Inquiry',
        enquirySource: 'CONTACT_PAGE',
        sourcePage: window.location.pathname,
        website: formData.website,
      });
      setKeepDraft(false);
      clearDraft(DRAFT_KEY);
      setStatus({ submitting: false, success: true, error: null, reference: saved.reference });
      trackLead(window.location.pathname);
      setFormData(EMPTY_FORM);
    } catch (err) {
      setStatus({ submitting: false, success: false, error: err.message });
    }
  };

  const fallbackText = getEnquiryFallbackMessage([
    ['Name', formData.name],
    ['Phone', formData.phone],
    ['Email', formData.email],
    ['Message', formData.message],
  ]);
  const whatsappUrl = buildWhatsAppUrl(getGeneralTripMessage());

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 pb-24">
      <div className="max-w-3xl">
        <span className="text-xs uppercase tracking-widest text-gold-text font-semibold">{page.eyebrow}</span>
        <h1 className="text-4xl sm:text-5xl font-serif font-bold text-forest-dark mt-2 mb-4">
          {page.heading}
        </h1>
        <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed font-light">
          {page.text}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Contact Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-forest-dark text-ivory rounded-3xl p-8 space-y-6 border border-gold/30 shadow-elevated">
            <h2 className="text-2xl font-serif font-bold text-ivory">{page.deskHeading}</h2>
            <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed">
              {page.deskText}
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-ivory/60 block">Email Inquiries</span>
                  <a href={`mailto:${contact.email}`} className="text-sm font-medium hover:text-gold transition-colors">
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-ivory/60 block">Direct Telephone</span>
                  <a href={`tel:${contact.phoneDisplay.replace(/[^0-9+]/g, '')}`} className="text-sm font-medium hover:text-gold transition-colors">
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-ivory/60 block">Operating Hours (IST)</span>
                  <span className="text-sm">{contact.operatingHours}</span>
                  <span className="text-xs text-gold-light block mt-0.5">{contact.emergencySupport}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-ivory/60 block">Operations Center</span>
                  <span className="text-sm">{contact.operationsCenter}</span>
                </div>
              </div>

              {OFFICIAL.filter(([field]) => contact[field]).map(([field, name]) => (
                <div key={field} className="flex items-start gap-3">
                  <Building2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs text-ivory/60 block">{name}</span>
                    <span className="text-sm whitespace-pre-line">{contact[field]}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-forest-light/50">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#25D366] hover:bg-[#20ba59] text-white font-semibold text-xs tracking-wide transition-transform hover:scale-105"
              >
                <MessageCircle size={16} />
                <span>Chat Instantly on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Quick Message Form */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-8 sm:p-10 border border-neutral-border shadow-soft">
          <h2 className="text-2xl font-serif font-bold text-forest-dark mb-2">{page.formHeading}</h2>
          <p className="text-xs sm:text-sm text-charcoal/70 mb-6">
            {page.formText}
          </p>

          {status.success ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-2xl text-center space-y-3">
              <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
              <h3 className="text-lg font-serif font-bold text-emerald-900">Message Received</h3>
              <p className="text-xs sm:text-sm text-emerald-800">
                Thank you! Your message has reached our Northeast planning desk. We will be in touch shortly.
              </p>
              <p className="text-xs sm:text-sm text-emerald-800">
                Your reference: <strong>#{status.reference}</strong>
              </p>
            </div>
          ) : (
            <form onInput={() => { start(); enquiryService.wakeServer(); }} aria-busy={status.submitting} onSubmit={handleSubmit} className="space-y-4">
              {status.error && (
                <EnquiryFailure
                  message={status.error}
                  enquiryText={fallbackText}
                  onRetry={handleSubmit}
                  isRetrying={status.submitting}
                />
              )}

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1" htmlFor="contact-name">Your Name *</label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  placeholder="e.g. Priya Roy"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-border text-sm focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1" htmlFor="contact-email">Email Address *</label>
                  <input
                  id="contact-email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-border text-sm focus:ring-2 focus:ring-forest focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-charcoal mb-1" htmlFor="contact-phone">Phone Number (Optional)</label>
                  <input
                  id="contact-phone"
                    type="tel"
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-neutral-border text-sm focus:ring-2 focus:ring-forest focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-charcoal mb-1" htmlFor="contact-message">Your Message or Query *</label>
                <textarea
                  id="contact-message"
                  rows={4}
                  maxLength={1000}
                  required
                  placeholder="Tell us what Northeast destinations or travel questions you have in mind..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-neutral-border text-sm focus:ring-2 focus:ring-forest focus:outline-none"
                />
              </div>

              <SpamTrap value={formData.website} onChange={(website) => setFormData({ ...formData, website })} />

              {status.submitting && <SendingNotice enquiryText={fallbackText} />}

              <button
                type="submit"
                disabled={status.submitting}
                className="w-full py-3 px-6 rounded-xl bg-forest hover:bg-forest-dark text-ivory text-xs uppercase tracking-wider font-bold shadow-md transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <Send size={14} />
                <span>{status.submitting ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-12"><ContentSections sections={CONTACT_SECTIONS} /></div>
    </div>
  );
};

export default ContactPage;
