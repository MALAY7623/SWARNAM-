import { useState } from 'react';
import { ChevronDown, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { FLAGSHIP_SALONS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { SvarnamMark } from './Navbar';

interface FooterGroup {
  id: string;
  title: string;
  links: { label: string; action: () => void }[];
}

export function Footer() {
  const { navigate, openAppointmentModal } = useStore();
  const [openAccordion, setOpenAccordion] = useState<string | null>('jewellery');

  const groups: FooterGroup[] = [
    {
      id: 'jewellery',
      title: 'Jewellery & Collections',
      links: [
        { label: 'All Fine Jewellery', action: () => navigate('/all-jewellery', {}) },
        {
          label: 'Necklaces & Haars',
          action: () => navigate('/all-jewellery', { category: 'Necklaces & Haars' }),
        },
        {
          label: 'Earrings & Jhumkas',
          action: () => navigate('/all-jewellery', { category: 'Earrings & Jhumkas' }),
        },
        {
          label: 'Rings & Solitaires',
          action: () => navigate('/all-jewellery', { category: 'Rings & Solitaires' }),
        },
        {
          label: 'Bangles & Bracelets',
          action: () => navigate('/all-jewellery', { category: 'Bangles & Bracelets' }),
        },
        {
          label: 'Traditional & Bridal Suites',
          action: () => navigate('/all-jewellery', { category: 'Traditional & Bridal' }),
        },
      ],
    },
    {
      id: 'services',
      title: 'Client Concierge',
      links: [
        { label: 'Gold Rate Today', action: () => navigate('/gold-rate-today') },
        { label: 'Book a Private Salon Viewing', action: () => openAppointmentModal('salon') },
        { label: 'Bridal Trousseau Consultation', action: () => openAppointmentModal('bridal') },
        { label: 'Old Gold Exchange Valuation', action: () => navigate('/gold-rate-today') },
        { label: 'Shopping Bag & Insured Transit', action: () => navigate('/shopping-bag') },
      ],
    },
    {
      id: 'house',
      title: 'The House of Svarnam',
      links: [
        { label: 'About Svarnam', action: () => navigate('/about') },
        { label: 'The Karigar Atelier', action: () => navigate('/about') },
        { label: 'BIS 916 HUID & GIA Assurance', action: () => navigate('/about') },
        { label: 'Virasat Royal Collection', action: () => navigate('/product/virasat-polki-suite') },
        { label: 'Kaveri Temple Collection', action: () => navigate('/product/kaveri-nakshi-haar') },
      ],
    },
  ];

  return (
    <footer className="bg-heritage-green text-warm-ivory border-t border-antique-gold/30">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10 lg:pt-20 lg:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-champagne/20">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="text-left cursor-pointer"
              aria-label="Svarnam Home"
            >
              <SvarnamMark light />
            </button>
            <p className="text-sm text-champagne/85 leading-relaxed max-w-sm">
              Three generations of Indian master goldsmithing—uniting BIS 916 hallmarked 22KT gold,
              syndicate uncut polki, and GIA-certified solitaires with absolute billing transparency.
            </p>
            <div className="flex items-start gap-2.5 text-xs text-champagne/90 pt-1">
              <ShieldCheck className="w-4 h-4 text-antique-gold shrink-0 mt-0.5" />
              <span>BIS 916 & 750 HUID Hallmarked · GIA / IGI Certified · 100% Insured Transit</span>
            </div>
          </div>

          {/* Desktop Columns */}
          <div className="hidden md:grid md:grid-cols-3 lg:col-span-5 gap-8">
            {groups.map((group) => (
              <div key={group.id}>
                <h3 className="font-sans text-[11px] uppercase tracking-[0.18em] text-antique-gold font-semibold mb-4">
                  {group.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <button
                        type="button"
                        onClick={link.action}
                        className="text-warm-ivory/80 hover:text-white transition-colors text-left cursor-pointer"
                      >
                        {link.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Mobile Accordions */}
          <div className="md:hidden divide-y divide-champagne/20 border-y border-champagne/20">
            {groups.map((group) => {
              const isOpen = openAccordion === group.id;
              return (
                <div key={group.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className="w-full py-4 flex items-center justify-between text-xs uppercase tracking-[0.16em] text-champagne font-medium cursor-pointer"
                  >
                    <span>{group.title}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-antique-gold transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="pb-4 space-y-2.5 text-sm">
                      {group.links.map((link) => (
                        <li key={link.label}>
                          <button
                            type="button"
                            onClick={link.action}
                            className="text-warm-ivory/80 hover:text-white text-left cursor-pointer"
                          >
                            {link.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {/* Flagship Salons Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-sans text-[11px] uppercase tracking-[0.18em] text-antique-gold font-semibold">
              Flagship Salons
            </h3>
            <div className="space-y-3.5 text-xs text-warm-ivory/80">
              {FLAGSHIP_SALONS.slice(0, 2).map((salon) => (
                <div key={salon.city} className="space-y-1">
                  <p className="font-medium text-warm-ivory flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-antique-gold shrink-0" />
                    <span>{salon.city}</span>
                  </p>
                  <p className="pl-5 text-champagne/75 leading-relaxed">{salon.address}</p>
                </div>
              ))}
              <div className="pt-2 flex items-center gap-2 text-champagne">
                <Phone className="w-3.5 h-3.5 text-antique-gold" />
                <span className="tabular-nums">Concierge: +91 22 4890 2200</span>
              </div>
              <button
                type="button"
                onClick={() => openAppointmentModal('salon')}
                className="inline-block mt-1 px-4 py-2.5 border border-antique-gold text-champagne hover:bg-antique-gold hover:text-heritage-green text-[11px] uppercase tracking-[0.16em] font-medium transition-colors rounded-[2px] cursor-pointer"
              >
                Schedule Salon Visit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-champagne/70 tracking-[0.06em]">
          <p>© {new Date().getFullYear()} Svarnam Fine Jewellery Pvt. Ltd. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <span>BIS Hallmark Policy</span>
            <span>Lifetime Exchange Guarantee</span>
            <span>Insured Transit Terms</span>
            <span>Privacy</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
