import React, { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, MapPin, X } from 'lucide-react';
import { FLAGSHIP_SALONS } from '../data/products';
import { useStore } from '../context/StoreContext';

export function AppointmentModal() {
  const { appointmentModal, closeAppointmentModal } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [salon, setSalon] = useState(FLAGSHIP_SALONS[0].city);
  const [date, setDate] = useState('');
  const [slot, setSlot] = useState('11:30 AM – 1:00 PM');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [referenceId, setReferenceId] = useState<string | null>(null);

  useEffect(() => {
    if (!appointmentModal.open) return;
    setError('');
    setReferenceId(null);
    if (appointmentModal.productName) {
      setNotes(`Enquiry regarding ${appointmentModal.productName}`);
    } else {
      setNotes('');
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeAppointmentModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [appointmentModal.open, appointmentModal.productName, closeAppointmentModal]);

  if (!appointmentModal.open) return null;

  const heading =
    appointmentModal.type === 'bridal'
      ? 'Book a Private Bridal Consultation'
      : appointmentModal.type === 'enquiry'
        ? 'Request Creation Specifications'
        : 'Book a Private Salon Viewing';

  const subtitle =
    appointmentModal.type === 'bridal'
      ? 'Reserve an unhurried family session in our private bridal lounge with a senior trousseau specialist.'
      : appointmentModal.type === 'enquiry'
        ? 'Receive an itemized weight, hallmark purity, diamond dossier, and customization sheet from our concierge.'
        : 'Experience our 22KT gold, polki, and solitaire creations personally at any Svarnam flagship salon.';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    const code = `SVR-${Math.floor(100000 + Math.random() * 900000)}`;
    setReferenceId(code);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/65 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      onClick={closeAppointmentModal}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-champagne rounded-[2px] p-6 sm:p-8 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={closeAppointmentModal}
          aria-label="Close modal"
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-charcoal-muted hover:text-heritage-green cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {referenceId ? (
          <div className="py-4 text-center">
            <CheckCircle2 className="w-11 h-11 text-semantic-success mx-auto mb-4 stroke-[1.5]" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-medium">
              Concierge Request Confirmed
            </p>
            <h2
              id="appointment-modal-title"
              className="mt-2 font-serif text-3xl text-heritage-green"
            >
              We Look Forward to Welcoming You
            </h2>
            <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
              Thank you, <strong className="text-charcoal">{name}</strong>. Your senior Svarnam
              specialist at <strong className="text-charcoal">{salon}</strong> will connect with you
              shortly to confirm your session.
            </p>

            <div className="mt-6 bg-warm-ivory border border-champagne/80 p-4 text-left space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-warm-grey uppercase tracking-[0.1em]">Reference No.</span>
                <span className="font-semibold text-heritage-green tabular-nums">{referenceId}</span>
              </div>
              {appointmentModal.productName && (
                <div className="flex justify-between">
                  <span className="text-warm-grey uppercase tracking-[0.1em]">Creation</span>
                  <span className="font-medium text-charcoal">{appointmentModal.productName}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-warm-grey uppercase tracking-[0.1em]">Preferred Slot</span>
                <span className="font-medium text-charcoal">
                  {date ? `${date} · ` : ''}
                  {slot}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={closeAppointmentModal}
              className="mt-6 w-full py-3.5 bg-heritage-green text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-heritage-green-deep transition-colors rounded-[2px] cursor-pointer"
            >
              Return to Svarnam
            </button>
          </div>
        ) : (
          <>
            <p className="text-[11px] uppercase tracking-[0.18em] text-antique-gold-dark font-medium">
              Svarnam Private Concierge
            </p>
            <h2
              id="appointment-modal-title"
              className="mt-1.5 font-serif text-2xl sm:text-3xl text-heritage-green"
            >
              {heading}
            </h2>
            <p className="mt-2 text-sm text-charcoal-muted leading-relaxed">{subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Meera Kulkarni"
                  className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98201 00000"
                    className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="meera@domain.in"
                    className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                  <MapPin className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-antique-gold" />
                  Preferred Flagship Salon
                </label>
                <select
                  value={salon}
                  onChange={(e) => setSalon(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                >
                  {FLAGSHIP_SALONS.map((s) => (
                    <option key={s.city} value={s.city}>
                      {s.city}
                    </option>
                  ))}
                  <option value="Private Video Consultation">
                    Private Video Salon Consultation (Pan-India & Global)
                  </option>
                </select>
              </div>

              {appointmentModal.type !== 'enquiry' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                      <Calendar className="w-3.5 h-3.5 inline mr-1 -mt-0.5 text-antique-gold" />
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                      Preferred Time Window
                    </label>
                    <select
                      value={slot}
                      onChange={(e) => setSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                    >
                      <option>11:30 AM – 1:00 PM</option>
                      <option>2:00 PM – 4:00 PM</option>
                      <option>4:30 PM – 6:30 PM</option>
                      <option>6:30 PM – 8:00 PM</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-charcoal-muted mb-1.5">
                  Notes or Specific Creations
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share trousseau preferences, ring sizing, or gold exchange questions..."
                  className="w-full px-3.5 py-2.5 bg-white border border-champagne text-sm text-charcoal focus:border-heritage-green rounded-[2px]"
                />
              </div>

              {error && (
                <p className="text-xs text-semantic-error font-medium" role="alert">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 bg-heritage-green text-white text-xs uppercase tracking-[0.18em] font-medium hover:bg-heritage-green-deep transition-colors rounded-[2px] cursor-pointer"
              >
                {appointmentModal.type === 'enquiry'
                  ? 'Submit Specification Request'
                  : 'Confirm Private Appointment'}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
