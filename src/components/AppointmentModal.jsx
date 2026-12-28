import { useEffect, useState } from 'react';
import { CalendarCheck, CheckCircle2, Lock, Mail, MessageCircle, X } from 'lucide-react';
import { submitLocalAppointment } from '../data/clinicData';

const SERVICE_OPTIONS = [
  'Psychiatric Evaluation (Initial) — ₹2,600 / 45 mins',
  'Sexology Consultation — ₹2,500 / 45 mins',
  'Therapy / Counselling Session — ₹2,000 / 60 mins',
  'Couples & Relationship Therapy — ₹3,000 / 60 mins',
  'Follow-up Consultation — ₹1,500',
];

const LOCATION_OPTIONS = [
  'Pancure Clinic (Santacruz West)',
  'Holy Spirit Hospital (Andheri East)',
  'AllCure SuperSpeciality Hospital (Jogeshwari East)',
  'Online Video Consultation',
];

export default function AppointmentModal({ isOpen, onClose, defaultLocation = '' }) {
  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    serviceType: SERVICE_OPTIONS[0],
    location: defaultLocation || LOCATION_OPTIONS[0],
    mode: 'In-Clinic',
    preferredDate: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    if (defaultLocation) {
      setForm((prev) => ({ ...prev, location: defaultLocation }));
    }
  }, [defaultLocation]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === 'mode' && value === 'Online'
        ? { location: 'Online Video Consultation' }
        : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const result = submitLocalAppointment(form);
      setConfirmation(result);
    } catch (err) {
      setError(err.message || 'Unable to submit request. Please call +91 90040 97064.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setConfirmation(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
    >
      <div className="bg-[#FBF9F4] border border-[#D6DDD5] rounded-2xl max-w-lg w-full shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-[#0F3D29] text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <CalendarCheck className="w-5 h-5 text-[#E5CE9E]" />
            <h2 id="appointment-modal-title" className="text-lg font-semibold">
              Request a Consultation
            </h2>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            className="text-white/75 hover:text-white p-1 rounded-md cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmation ? (
          <div className="p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#0F3D29]/10 text-[#0F3D29] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-[#0F3D29]">
              Consultation Request Received
            </h3>
            <p className="text-sm text-[#1A211D]/80 leading-relaxed">
              {confirmation.message}
            </p>
            <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-xl p-4 text-sm">
              <div className="text-xs uppercase tracking-wider text-[#1A211D]/60">
                Reference ID
              </div>
              <div className="text-lg font-bold text-[#0F3D29] mt-0.5">
                {confirmation.confirmationId}
              </div>
              <div className="text-xs text-[#1A211D]/80 mt-2 space-y-0.5">
                <div>{confirmation.summary.fullName} • {confirmation.summary.phone}</div>
                <div>{confirmation.summary.location}</div>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href={confirmation.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#EFECE2] hover:bg-[#E5CE9E]/60 border border-[#D6DDD5] text-[#0F3D29] text-xs font-semibold py-2.5 px-3 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp</span>
              </a>
              <a
                href={confirmation.mailtoUrl}
                className="bg-[#EFECE2] hover:bg-[#E5CE9E]/60 border border-[#D6DDD5] text-[#0F3D29] text-xs font-semibold py-2.5 px-3 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>Send via Email</span>
              </a>
            </div>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="w-full bg-[#0F3D29] hover:bg-[#144A33] text-white font-medium py-2.5 rounded-lg transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
            <div className="flex items-center gap-2 text-xs text-[#0F3D29] bg-[#EFECE2] px-3 py-2 rounded-lg">
              <Lock className="w-3.5 h-3.5 shrink-0" />
              <span>All enquiries are strictly confidential and handled directly by the clinic.</span>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 text-xs rounded-lg px-3 py-2.5">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 98XXX XXXXX"
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Email (Optional)
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  name="preferredDate"
                  value={form.preferredDate}
                  onChange={handleChange}
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                Consultation Type *
              </label>
              <select
                name="serviceType"
                value={form.serviceType}
                onChange={handleChange}
                className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
              >
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Consultation Mode
                </label>
                <select
                  name="mode"
                  value={form.mode}
                  onChange={handleChange}
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                >
                  <option value="In-Clinic">In-Clinic</option>
                  <option value="Online">Online Video</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                  Preferred Location
                </label>
                <select
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
                >
                  {LOCATION_OPTIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1A211D] mb-1">
                Brief Note (Optional)
              </label>
              <textarea
                name="notes"
                rows={2}
                value={form.notes}
                onChange={handleChange}
                placeholder="Preferred time slot or brief concern..."
                className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-[#0F3D29]"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0F3D29] hover:bg-[#144A33] disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition-colors cursor-pointer"
            >
              {submitting ? 'Submitting Request...' : 'Confirm Appointment Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
