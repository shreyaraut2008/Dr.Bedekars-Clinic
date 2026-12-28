import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Calendar,
  CalendarCheck,
  CheckCircle2,
  ChevronRight,
  Clock,
  Hospital,
  Laptop,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Stethoscope,
  Users,
  Video,
} from 'lucide-react';
import botanicalLeaf from '../assets/botanical-leaf.svg';
import contactHeroRoom from '../assets/contact-hero-room.jpg';
import { submitLocalAppointment } from '../data/clinicData';

const TRUST_FEATURES = [
  { label: 'Multiple Consultation Locations', icon: Calendar },
  { label: 'Confidential & Respectful Care', icon: ShieldCheck },
  { label: 'Individual, Couple & Family Consultations', icon: Users },
  { label: 'In-Clinic & Online Consultation*', icon: Video },
];

const LOCATION_OPTIONS = [
  'Pancure Clinic – Santacruz West',
  'Holy Spirit Hospital – Andheri East',
  'AllCure SuperSpeciality Hospital – Jogeshwari East',
  'Online Consultation',
];

const TIME_SLOTS = [
  'Morning (10:00 AM – 1:00 PM)',
  'Afternoon (2:00 PM – 5:00 PM)',
  'Evening (5:30 PM – 8:30 PM)',
  'Tue & Fri: 11:00 AM – 1:00 PM (Holy Spirit Hospital)',
];

const CLINIC_CARDS = [
  {
    id: 'pancure',
    name: 'Pancure Clinic',
    formValue: 'Pancure Clinic – Santacruz West',
    address:
      'Shop No. 4, Desai Apartment, Dattatray Road, Hasmukh Nagar, Santacruz West, Mumbai – 400054',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Pancure+Clinic+Santacruz+West+Mumbai+400054',
    icon: Building2,
    phone: '+91 90040 97064',
    timingLabel: null,
    timingValue: null,
  },
  {
    id: 'holy-spirit',
    name: 'Holy Spirit Hospital',
    formValue: 'Holy Spirit Hospital – Andheri East',
    address: 'Mahakali Caves Road, Andheri East, Mumbai – 400093',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=Holy+Spirit+Hospital+Mahakali+Caves+Road+Andheri+East+Mumbai+400093',
    icon: Hospital,
    phone: '+91 22 4247 8888',
    timingLabel: 'Consultation Timing',
    timingValue: 'Tue & Fri: 11:00 AM – 1:00 PM',
  },
  {
    id: 'allcure',
    name: 'AllCure SuperSpeciality Hospital',
    formValue: 'AllCure SuperSpeciality Hospital – Jogeshwari East',
    address:
      'Jogeshwari Station Road, above ICICI Bank ATM, Jogeshwari East, Mumbai – 400060',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=AllCure+SuperSpeciality+Hospital+Jogeshwari+East+Mumbai+400060',
    icon: Stethoscope,
    phone: null,
    timingLabel: 'Timings',
    timingValue: 'By appointment',
  },
];

export default function ContactPage() {
  const formCardRef = useRef(null);
  const fullNameInputRef = useRef(null);

  const [form, setForm] = useState({
    fullName: '',
    age: '',
    contactNumber: '',
    email: '',
    location: '',
    preferredDate: '',
    preferredTime: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const selectLocationAndScroll = (locationValue) => {
    setForm((prev) => ({ ...prev, location: locationValue }));
    setConfirmation(null);
    setError('');
    formCardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => {
      fullNameInputRef.current?.focus();
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!form.location) {
      setError('Please select a preferred consultation location.');
      return;
    }
    if (!form.preferredDate) {
      setError('Please select a preferred date.');
      return;
    }

    setSubmitting(true);
    try {
      const normalizedPhone = form.contactNumber.trim().startsWith('+')
        ? form.contactNumber.trim()
        : `+91 ${form.contactNumber.trim()}`;

      const result = submitLocalAppointment({
        fullName: form.fullName,
        age: form.age ? Number(form.age) : null,
        contactNumber: normalizedPhone,
        email: form.email,
        location: form.location,
        preferredDate: form.preferredDate,
        preferredTime: form.preferredTime,
        mode: form.location === 'Online Consultation' ? 'Online' : 'In-Clinic',
        notes: form.notes,
      });

      setConfirmation(result);
      setForm({
        fullName: '',
        age: '',
        contactNumber: '',
        email: '',
        location: '',
        preferredDate: '',
        preferredTime: '',
        notes: '',
      });
    } catch (err) {
      setError(
        err.message ||
          'Unable to submit your appointment request. Please call +91 90040 97064.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl =
    'https://wa.me/919004097064?text=' +
    encodeURIComponent(
      'Hello, I would like to enquire about an appointment with Dr. Harish P. Bedekar.'
    );

  return (
    <div className="bg-[#F7F5EE] text-[#1A211D]">
      {/* 2. PAGE HERO BANNER */}
      <section className="relative overflow-hidden bg-[#0F3D29] text-white">
        {/* Right 40% photorealistic consultation-room scene blended seamlessly left-to-right */}
        <div
          className="hidden md:block absolute inset-y-0 right-0 w-[45%] lg:w-[40%] pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src={contactHeroRoom}
            alt=""
            className="w-full h-full object-cover object-right"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D29] via-[#0F3D29]/45 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 lg:py-14">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs text-white/75 mb-3"
          >
            <Link to="/" className="hover:text-[#E5CE9E] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#E5CE9E]/80" />
            <span className="text-white font-medium">Contact</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            Book an Appointment &amp; Contact
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            Take the first step towards better mental health. Schedule a consultation
            with Dr. Harish P. Bedekar at one of the preferred locations.
          </p>
        </div>
      </section>

      {/* 3. 4-ITEM TRUST / FEATURE STRIP */}
      <section className="bg-[#FBF9F4] border-b border-[#D6DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-[#D6DDD5]">
            {TRUST_FEATURES.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-start lg:justify-center gap-2.5 px-2 py-1"
              >
                <Icon className="w-5 h-5 text-[#0F3D29] shrink-0" strokeWidth={1.7} />
                <span className="text-xs sm:text-[13px] font-medium text-[#1A211D]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MAIN TWO-COLUMN SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Book an Appointment Card */}
          <div
            ref={formCardRef}
            className="lg:col-span-6 bg-[#FBF9F4] rounded-2xl border border-[#D6DDD5] shadow-md overflow-hidden scroll-mt-24"
          >
            <div className="bg-[#0F3D29] text-white px-6 py-4 flex items-center gap-2.5">
              <CalendarCheck className="w-5 h-5 text-[#E5CE9E]" />
              <h2 className="text-xl sm:text-2xl font-bold text-white">
                Book an Appointment
              </h2>
            </div>

            <div className="p-6">
              <p className="text-xs sm:text-sm text-[#1A211D]/80 mb-5 leading-relaxed">
                Fill in your details and our team will get in touch to confirm your
                appointment.
              </p>

              {confirmation && (
                <div
                  role="status"
                  className="mb-5 bg-[#EFECE2] border border-[#0F3D29]/30 rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#0F3D29] shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm space-y-1">
                      <div className="font-bold text-[#0F3D29]">
                        Appointment Request Ready ({confirmation.confirmationId})
                      </div>
                      <p className="text-[#1A211D]/85">{confirmation.message}</p>
                      <div className="text-xs text-[#1A211D]/80 pt-1">
                        <strong>{confirmation.summary.fullName}</strong> •{' '}
                        {confirmation.summary.location} •{' '}
                        {confirmation.summary.preferredDate}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-8">
                    <a
                      href={confirmation.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#0F3D29] hover:bg-[#144A33] text-white text-xs font-semibold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-[#E5CE9E]" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={confirmation.mailtoUrl}
                      className="bg-white hover:bg-[#F7F5EE] border border-[#D6DDD5] text-[#0F3D29] text-xs font-semibold px-3.5 py-2 rounded-lg inline-flex items-center gap-1.5 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-5 bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm rounded-xl px-4 py-3"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name | Age */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-8">
                    <label
                      htmlFor="contact-fullName"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Full Name <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-fullName"
                      ref={fullNameInputRef}
                      type="text"
                      name="fullName"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label
                      htmlFor="contact-age"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Age
                    </label>
                    <input
                      id="contact-age"
                      type="number"
                      name="age"
                      min="1"
                      max="120"
                      value={form.age}
                      onChange={handleChange}
                      placeholder="Enter age"
                      className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                    />
                  </div>
                </div>

                {/* Contact Number | Email (Optional) */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-6">
                    <label
                      htmlFor="contact-number"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Contact Number <span className="text-red-700">*</span>
                    </label>
                    <div className="flex items-stretch">
                      <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-[#D6DDD5] bg-[#EFECE2] text-xs font-semibold text-[#1A211D]">
                        +91
                      </span>
                      <input
                        id="contact-number"
                        type="tel"
                        name="contactNumber"
                        required
                        value={form.contactNumber}
                        onChange={handleChange}
                        placeholder="Enter your mobile number"
                        className="w-full bg-white border border-[#D6DDD5] rounded-r-lg px-3 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-6">
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Email (Optional)
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Enter your email address"
                      className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                    />
                  </div>
                </div>

                {/* Preferred Consultation Location */}
                <div>
                  <label
                    htmlFor="contact-location"
                    className="block text-xs font-semibold text-[#1A211D] mb-1"
                  >
                    Preferred Consultation Location <span className="text-red-700">*</span>
                  </label>
                  <select
                    id="contact-location"
                    name="location"
                    required
                    value={form.location}
                    onChange={handleChange}
                    className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                  >
                    <option value="">Select a location</option>
                    {LOCATION_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Date | Preferred Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-date"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Preferred Date <span className="text-red-700">*</span>
                    </label>
                    <input
                      id="contact-date"
                      type="date"
                      name="preferredDate"
                      required
                      value={form.preferredDate}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-time"
                      className="block text-xs font-semibold text-[#1A211D] mb-1"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="contact-time"
                      name="preferredTime"
                      value={form.preferredTime}
                      onChange={handleChange}
                      className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                    >
                      <option value="">Select time</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Reason for Consultation / Message */}
                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold text-[#1A211D] mb-1"
                  >
                    Reason for Consultation / Message
                  </label>
                  <textarea
                    id="contact-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={handleChange}
                    placeholder="Briefly describe your concern (optional)"
                    className="w-full bg-white border border-[#D6DDD5] rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#0F3D29]"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0F3D29] hover:bg-[#144A33] disabled:opacity-60 text-white font-semibold text-sm py-3 rounded-lg inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <CalendarCheck className="w-4 h-4 text-[#E5CE9E]" />
                  <span>{submitting ? 'Submitting Request...' : 'Request Appointment'}</span>
                </button>

                <p className="flex items-center justify-center gap-1.5 text-[11px] text-[#1A211D]/70 pt-0.5">
                  <Lock className="w-3.5 h-3.5 text-[#0F3D29]" />
                  <span>Your information is kept confidential and secure.</span>
                </p>
              </form>
            </div>
          </div>

          {/* Right Column — Consultation Locations */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2.5 pb-1">
              <MapPin className="w-5 h-5 text-[#0F3D29]" />
              <h2 className="text-2xl font-bold text-[#0F3D29]">
                Consultation Locations
              </h2>
            </div>

            <div className="space-y-4">
              {CLINIC_CARDS.map((clinic) => {
                const ClinicIcon = clinic.icon;
                return (
                  <div
                    key={clinic.id}
                    className="bg-[#FBF9F4] border border-[#D6DDD5] rounded-2xl p-5 shadow-2xs grid grid-cols-1 sm:grid-cols-12 gap-4 items-center"
                  >
                    {/* Left Address Info */}
                    <div className="sm:col-span-7 flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-[#EFECE2] border border-[#D6DDD5] flex items-center justify-center text-[#0F3D29] shrink-0 mt-0.5">
                        <ClinicIcon className="w-5 h-5" strokeWidth={1.7} />
                      </div>
                      <div>
                        <h3 className="font-sans text-base font-bold text-[#0F3D29]">
                          {clinic.name}
                        </h3>
                        <p className="text-xs text-[#1A211D]/80 mt-1 leading-relaxed">
                          {clinic.address}
                        </p>
                        <a
                          href={clinic.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F3D29] hover:underline mt-2"
                        >
                          <MapPin className="w-3.5 h-3.5" />
                          <span>View on Maps</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Right Sand Box + Book Button */}
                    <div className="sm:col-span-5 flex flex-col gap-2.5">
                      <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-xl px-3.5 py-2.5 text-xs space-y-1.5">
                        {clinic.timingLabel && (
                          <div className="flex items-start gap-2 text-[#1A211D]">
                            <Clock className="w-3.5 h-3.5 text-[#0F3D29] mt-0.5 shrink-0" />
                            <div>
                              <div className="font-semibold text-[#0F3D29]">
                                {clinic.timingLabel}
                              </div>
                              <div className="text-[11px] text-[#1A211D]/80">
                                {clinic.timingValue}
                              </div>
                            </div>
                          </div>
                        )}
                        {clinic.phone && (
                          <div className="flex items-center gap-2 font-semibold text-[#0F3D29]">
                            <Phone className="w-3.5 h-3.5 shrink-0" />
                            <a href={`tel:${clinic.phone.replace(/\s+/g, '')}`}>
                              {clinic.phone}
                            </a>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => selectLocationAndScroll(clinic.formValue)}
                        className="w-full bg-[#0F3D29] hover:bg-[#144A33] text-white text-xs font-semibold py-2.5 px-3 rounded-lg inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <span>Book at this Location</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. 3-COLUMN INFO ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Get in Touch */}
          <div className="relative overflow-hidden bg-[#0F3D29] text-white rounded-2xl p-6 shadow-md flex flex-col justify-between gap-5">
            <img
              src={botanicalLeaf}
              alt=""
              aria-hidden="true"
              className="absolute -right-6 -bottom-6 w-40 opacity-20 pointer-events-none select-none"
            />
            <div className="relative space-y-3">
              <div className="flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5 text-[#E5CE9E]" />
                <h2 className="text-xl font-bold text-white">Get in Touch</h2>
              </div>
              <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                For appointment enquiries, consultation details or general questions,
                feel free to reach out.
              </p>

              <div className="space-y-2.5 pt-2 text-sm">
                <a
                  href="tel:+919004097064"
                  className="flex items-center gap-2.5 text-white hover:text-[#E5CE9E] transition-colors font-semibold"
                >
                  <Phone className="w-4 h-4 text-[#E5CE9E]" />
                  <span>+91 90040 97064</span>
                </a>
                <a
                  href="mailto:info@drharishbedekar.com"
                  className="flex items-center gap-2.5 text-white/90 hover:text-[#E5CE9E] transition-colors text-xs sm:text-sm break-all"
                >
                  <Mail className="w-4 h-4 text-[#E5CE9E] shrink-0" />
                  <span>info@drharishbedekar.com</span>
                </a>
              </div>
            </div>

            <div className="relative pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#EFECE2] hover:bg-[#E5CE9E] text-[#0F3D29] text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-xl inline-flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Message on WhatsApp</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Card 2: Find Us on Map */}
          <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center gap-2.5 text-[#0F3D29]">
              <MapPin className="w-5 h-5" />
              <h2 className="text-xl font-bold">Find Us on Map</h2>
            </div>

            <div className="relative rounded-xl overflow-hidden border border-[#D6DDD5] bg-[#E3EAE3] h-48">
              <iframe
                title="Dr. Harish P. Bedekar Mumbai Clinic Locations Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.8150%2C19.0750%2C72.8900%2C19.1450&amp;layer=mapnik"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <a
                href={CLINIC_CARDS[0].mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FBF9F4] border border-[#D6DDD5] hover:border-[#0F3D29] text-[#0F3D29] font-medium px-2.5 py-1 rounded-full transition-colors"
              >
                Pancure Clinic (Santacruz W)
              </a>
              <a
                href={CLINIC_CARDS[1].mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FBF9F4] border border-[#D6DDD5] hover:border-[#0F3D29] text-[#0F3D29] font-medium px-2.5 py-1 rounded-full transition-colors"
              >
                Holy Spirit (Andheri E)
              </a>
              <a
                href={CLINIC_CARDS[2].mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#FBF9F4] border border-[#D6DDD5] hover:border-[#0F3D29] text-[#0F3D29] font-medium px-2.5 py-1 rounded-full transition-colors"
              >
                AllCure (Jogeshwari E)
              </a>
            </div>
          </div>

          {/* Card 3: Consultation Hours */}
          <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-[#0F3D29]">
              <Clock className="w-5 h-5" />
              <h2 className="text-xl font-bold">Consultation Hours</h2>
            </div>

            <ul className="space-y-4 text-xs sm:text-[13px]">
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#0F3D29] mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-[#0F3D29]">Holy Spirit Hospital</div>
                  <div className="text-[#1A211D]/80 mt-0.5">
                    Tuesday &amp; Friday:
                    <br />
                    11:00 AM – 1:00 PM
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#0F3D29] mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-[#0F3D29]">Pancure Clinic</div>
                  <div className="text-[#1A211D]/80 mt-0.5">
                    By appointment
                    <br />
                    (Please contact for available slots)
                  </div>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#0F3D29] mt-0.5 shrink-0" />
                <div>
                  <div className="font-bold text-[#0F3D29]">
                    AllCure SuperSpeciality Hospital
                  </div>
                  <div className="text-[#1A211D]/80 mt-0.5">By appointment</div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 6. ONLINE CONSULTATION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 sm:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#FBF9F4] border border-[#D6DDD5] flex items-center justify-center text-[#0F3D29] shrink-0">
              <Laptop className="w-6 h-6" strokeWidth={1.7} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#0F3D29]">
                Online Consultation
              </h2>
              <p className="text-xs sm:text-sm text-[#1A211D]/80 mt-0.5">
                Unable to visit in person? Online consultations are available on prior
                appointment. Contact us to know more.
              </p>
            </div>
          </div>

          <div className="w-full md:w-auto md:border-l md:border-[#D6DDD5] md:pl-8 shrink-0">
            <button
              type="button"
              onClick={() => selectLocationAndScroll('Online Consultation')}
              className="w-full md:w-auto bg-[#FBF9F4] hover:bg-white border border-[#0F3D29]/45 text-[#0F3D29] font-semibold text-xs sm:text-sm px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Video className="w-4 h-4" />
              <span>Enquire for Online Consultation</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
