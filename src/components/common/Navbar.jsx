import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Compass, MapPin, Calendar, Info, PhoneCall, ChevronRight, BookOpen } from 'lucide-react';
import { prerendered } from '../../services/prerendered';
import BrandLogo from './BrandLogo';
import { useSite } from '../../services/siteContent';

const ICONS = { '/destinations': MapPin, '/itineraries': Calendar, '/guides': BookOpen, '/about': Info, '/contact': PhoneCall };

/** The menu from the admin panel. Once guides are published, a Guides link follows the itineraries unless the menu already has one. */
const withGuides = (links) => {
  if (!prerendered('guidesAvailable') || links.some((l) => l.to === '/guides')) return links;
  const at = links.findIndex((l) => l.to === '/itineraries');
  const guides = { label: 'Travel Guides', to: '/guides' };
  return at < 0 ? [...links, guides] : [...links.slice(0, at + 1), guides, ...links.slice(at + 1)];
};

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location.pathname, location.search]);
  const { sections: { navigation } } = useSite();
  const navLinks = [{ name: 'Home', href: '/', icon: Compass }, ...withGuides(navigation.links).filter(link => link.to !== '/').map(link => ({
    name: link.label, href: link.to, icon: ICONS[link.to] || Compass,
  }))];
  const isActive = (href) => href === '/' ? location.pathname === '/' : location.pathname === href || location.pathname.startsWith(href + '/');

  return (
    <header className={`coast-nav sticky top-0 z-40 ${isScrolled ? 'coast-nav-scrolled' : ''}`}>
      <div className="coast-nav-inner">
        <BrandLogo variant="dark" />
        <nav className="coast-desktop-nav" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link key={link.href} to={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="coast-nav-actions">
          <Link to="/plan-trip" className="coast-header-cta"><Compass size={17} aria-hidden="true" /> <span>Plan a trip</span></Link>
          <button type="button" onClick={() => setIsOpen(!isOpen)} className="coast-menu-toggle"
            aria-label={isOpen ? 'Close main menu' : 'Open main menu'} aria-expanded={isOpen} aria-controls={isOpen ? 'mobile-links' : undefined}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>
      {isOpen && (
        <nav id="mobile-links" className="coast-mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return <Link key={link.href} to={link.href} aria-current={isActive(link.href) ? 'page' : undefined}>
              <Icon size={19} aria-hidden="true" /> {link.name} <ChevronRight size={18} aria-hidden="true" />
            </Link>;
          })}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
