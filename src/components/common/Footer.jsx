import React from 'react';
import { Link } from 'react-router-dom';
import { analyticsAvailable, reopenConsent } from '../../analytics/analytics';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { PhotoCreditsList } from './PhotoCredits';
import { useSite } from '../../services/siteContent';
import { prerendered } from '../../services/prerendered';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { contact, footer, social } = useSite().sections;

  return (
    <footer className="below-fold bg-forest-dark text-ivory/80 pt-16 pb-12 border-t border-forest-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* The last column may grow, so that the email address never sticks out */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[repeat(4,minmax(0,1fr))_minmax(min-content,1fr)] gap-10 pb-12 border-b border-forest-light/30">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="light" size="large" />
            <p className="text-sm text-ivory/70 leading-relaxed max-w-sm">
              {footer.about}
            </p>
            {footer.partnerNote && (
              <div className="pt-2 text-xs text-gold/80 italic">
                {footer.partnerNote}
              </div>
            )}
          </div>

          {/* Northeast Destinations */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">{footer.destinationsHeading}</h3>
            <ul className="space-y-2 text-sm">
              {footer.destinationLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-gold transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/destinations" className="text-gold/90 hover:underline inline-block pt-1">
                  View All Destinations &rarr;
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">{footer.travelHeading}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/plan-trip" className="hover:text-gold transition-colors font-medium text-ivory">
                  Plan Your Custom Trip
                </Link>
              </li>
              <li>
                <Link to="/itineraries" className="hover:text-gold transition-colors">
                  Sample Itineraries
                </Link>
              </li>
              <li>
                <Link to="/trips" className="hover:text-gold transition-colors">
                  Trips for Families &amp; Couples
                </Link>
              </li>
              {prerendered('guidesAvailable') && (
                <li>
                  <Link to="/guides" className="hover:text-gold transition-colors">
                    Travel Guides
                  </Link>
                </li>
              )}
              <li>
                <Link to="/about" className="hover:text-gold transition-colors">
                  About Our Philosophy
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gold transition-colors">
                  Contact Our Specialists
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">{footer.contactHeading}</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a href={`mailto:${contact.email}`} className="hover:text-gold transition-colors">
                  {contact.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href={`tel:${contact.phoneDisplay.replace(/[^0-9+]/g, '')}`} className="hover:text-gold transition-colors">
                  {contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-ivory/60 pt-1">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>{footer.operations}</span>
              </li>
              {social.links.length > 0 && (
                <li className="flex flex-wrap gap-x-4 gap-y-1 pt-1">
                  {social.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">{link.label}</a>
                  ))}
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-ivory/60 gap-4">
          <p>&copy; {currentYear} {footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-ivory transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-ivory transition-colors">Terms of Service</Link>
            {analyticsAvailable() && (
              <button type="button" onClick={reopenConsent} className="hover:text-ivory transition-colors">Cookie settings</button>
            )}
          </div>
        </div>

        <PhotoCreditsList />
      </div>
    </footer>
  );
};

export default Footer;
