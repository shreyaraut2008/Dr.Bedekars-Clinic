import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Baby,
  BookOpen,
  Brain,
  Building2,
  CalendarCheck,
  Frown,
  Heart,
  HeartHandshake,
  Hospital,
  Lock,
  MapPin,
  Medal,
  MessageCircleMore,
  Microscope,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Tag,
  Trophy,
  UserCheck,
  Users,
  Video,
  WineOff,
} from 'lucide-react';
import doctorPortrait from '../assets/doctor-portrait.jpg';
import botanicalLeaf from '../assets/botanical-leaf.svg';
import {
  clinicInfo,
  consultationRates as rates,
} from '../data/clinicData';

const FOCUS_PILLARS = [
  {
    id: 'psychiatric-medicine',
    title: 'Psychiatric Medicine',
    description:
      'Diagnosis and treatment of depression, anxiety, stress, mood disorders, OCD, and other mental health conditions.',
    icon: 'brain',
  },
  {
    id: 'clinical-sexology',
    title: 'Clinical Sexology',
    description:
      'Evaluation and treatment for sexual health concerns, intimacy issues and psychosexual disorders with sensitivity and privacy.',
    icon: 'sexology',
  },
  {
    id: 'therapeutic-counselling',
    title: 'Therapeutic Counselling',
    description:
      'Individual, couple and family counselling, behaviour therapy, addiction support and personal development.',
    icon: 'therapy',
  },
];

const SPECIALTY_STRIP = [
  { label: 'Anxiety & Stress', icon: Brain },
  { label: 'Depression & Mood Disorders', icon: Frown },
  { label: 'Relationship & Couple Counselling', icon: Users },
  { label: 'Sexual Health & Intimacy', icon: HeartHandshake },
  { label: 'Child & Adolescent Behaviour', icon: Baby },
  { label: 'Addiction Counselling', icon: WineOff },
  { label: 'Geriatric Mental Health', icon: UserCheck },
  { label: 'Learning & Development', icon: BookOpen },
];

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Extensive Experience',
    description: '30+ years in psychiatric and sexual health care.',
    icon: Award,
  },
  {
    title: 'Patient-Centred Care',
    description: 'Empathetic, respectful and non-judgemental approach.',
    icon: Heart,
  },
  {
    title: 'Evidence-Based Treatment',
    description: 'Scientifically-backed therapies tailored to individual needs.',
    icon: Microscope,
  },
  {
    title: 'Privacy & Confidentiality',
    description: 'A safe and comfortable space for open discussion.',
    icon: Lock,
  },
];

const LOCATION_ICONS = [Building2, Hospital, Stethoscope];

function PillarIcon({ type }) {
  if (type === 'brain') {
    return <Brain className="w-8 h-8 text-[#E5CE9E]" strokeWidth={1.6} />;
  }
  if (type === 'therapy') {
    return <MessageCircleMore className="w-8 h-8 text-[#E5CE9E]" strokeWidth={1.6} />;
  }
  // Interlocking gender/sexology symbol matching the reference card
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className="w-8 h-8 text-[#E5CE9E]"
      aria-hidden="true"
    >
      <circle cx="14" cy="19" r="6.5" stroke="currentColor" strokeWidth="2.1" />
      <path d="M14 25.5V32M10.5 29H17.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="22.5" cy="13.5" r="6.5" stroke="currentColor" strokeWidth="2.1" />
      <path d="M27.2 8.8L31.5 4.5M26.5 4.5H31.5V9.5" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage({ onBookClick }) {
  const locationBookingNames = {
    pancure: 'Pancure Clinic (Santacruz West)',
    'holy-spirit': 'Holy Spirit Hospital (Andheri East)',
    allcure: 'AllCure SuperSpeciality Hospital (Jogeshwari East)',
  };

  return (
    <div className="bg-[#F7F5EE] text-[#1A211D]">
      {/* 2. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#F7F5EE]">
        {/* Deep forest-green curved background block */}
        <div
          className="absolute inset-y-0 left-0 w-full lg:w-[74%] hero-curve-bg lg:rounded-br-[120px] pointer-events-none"
          aria-hidden="true"
        />
        {/* Subtle botanical accent on the cream right edge */}
        <img
          src={botanicalLeaf}
          alt="Subtle botanical leaf accent"
          className="hidden lg:block absolute right-0 top-0 w-64 opacity-60 pointer-events-none select-none rotate-12"
        />
        {/* Subtle dark leaf watermark inside green hero */}
        <img
          src={botanicalLeaf}
          alt=""
          aria-hidden="true"
          className="hidden md:block absolute left-1/3 bottom-0 w-72 opacity-10 pointer-events-none select-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 text-white space-y-6">
              <div className="inline-block bg-[#E5CE9E] text-[#1A211D] text-xs sm:text-sm font-semibold px-4 py-1.5 rounded-full shadow-xs">
                {clinicInfo.doctor.tagline}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[46px] font-bold leading-[1.14] tracking-tight text-white">
                Restoring Mental Harmony
                <br />
                &amp; Intimate Wellness
              </h1>

              <p className="text-sm sm:text-base text-white/90 max-w-xl leading-relaxed">
                Compassionate, evidence-based psychiatric treatment, sexual health care
                and personalised therapy for individuals, couples and families by{' '}
                <strong className="font-semibold text-white">
                  Dr. Harish P. Bedekar
                </strong>{' '}
                — Psychiatrist and Sexologist.
              </p>

              {/* Hero CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onBookClick()}
                  className="bg-[#E5CE9E] hover:bg-[#ecd7ab] text-[#0F3D29] font-semibold text-sm sm:text-base px-6 py-3 rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#focus-areas"
                  className="border border-[#E5CE9E]/65 hover:bg-white/10 text-white font-medium text-sm sm:text-base px-6 py-3 rounded-lg transition-colors"
                >
                  Explore Services
                </a>
              </div>

              {/* 3-Item Trust Bar */}
              <div className="pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x sm:divide-white/20 max-w-xl">
                <div className="flex items-center gap-2.5 sm:pr-4">
                  <ShieldCheck className="w-5 h-5 text-[#E5CE9E] shrink-0" />
                  <span className="text-xs sm:text-[13px] text-white/90 leading-snug">
                    Confidential
                    <br className="hidden sm:inline" /> &amp; Respectful Care
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:px-4">
                  <Users className="w-5 h-5 text-[#E5CE9E] shrink-0" />
                  <span className="text-xs sm:text-[13px] text-white/90 leading-snug">
                    Personalised
                    <br className="hidden sm:inline" /> Treatment Plans
                  </span>
                </div>
                <div className="flex items-center gap-2.5 sm:pl-4">
                  <Sprout className="w-5 h-5 text-[#E5CE9E] shrink-0" />
                  <span className="text-xs sm:text-[13px] text-white/90 leading-snug">
                    Evidence-Based
                    <br className="hidden sm:inline" /> Approach
                  </span>
                </div>
              </div>
            </div>

            {/* Right Doctor Portrait */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[420px]">
                <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/85 bg-[#EFECE2]">
                  <img
                    src={doctorPortrait}
                    alt="Dr. Harish P. Bedekar, Senior Psychiatrist and Sexologist, seated at his consultation desk"
                    className="w-full h-[360px] sm:h-[390px] object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DOCTOR SUMMARY STRIP */}
      <section className="bg-[#FBF9F4] border-y border-[#D6DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-4 lg:border-r lg:border-[#D6DDD5] lg:pr-6">
              <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#144A33] mb-1">
                ABOUT THE DOCTOR
              </div>
              <h2 className="text-2xl font-bold text-[#0F3D29]">
                {clinicInfo.doctor.name}
              </h2>
              <p className="text-xs sm:text-sm text-[#1A211D]/80 mt-1 font-medium">
                {clinicInfo.doctor.credentials} &nbsp;|&nbsp; {clinicInfo.doctor.title}
              </p>
            </div>

            <div className="lg:col-span-5">
              <p className="text-xs sm:text-[13.5px] text-[#1A211D]/85 leading-relaxed">
                {clinicInfo.doctor.summary}
              </p>
            </div>

            <div className="lg:col-span-3 flex lg:justify-end">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 border border-[#0F3D29]/40 bg-white hover:bg-[#EFECE2] text-[#0F3D29] text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                <span>Know More About Him</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CLINICAL FOCUS AREAS */}
      <section id="focus-areas" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F3D29]">
            Clinical Focus Areas
          </h2>
          <p className="text-sm text-[#1A211D]/80 mt-1.5">
            Comprehensive care for a wide range of mental health and sexual health concerns.
          </p>
        </div>

        {/* 3 Dark-Green Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FOCUS_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="bg-[#0F3D29] text-white rounded-xl p-6 shadow-md flex items-start gap-4 hover:bg-[#144A33] transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-white/8 border border-[#E5CE9E]/30 flex items-center justify-center shrink-0 mt-0.5">
                <PillarIcon type={pillar.icon} />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-[13px] text-white/85 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 8-Item Horizontal/Wrapping Icon Strip */}
        <div className="mt-6 bg-[#EFECE2] border border-[#D6DDD5] rounded-xl overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 divide-y sm:divide-y-0 sm:divide-x divide-[#D6DDD5]">
            {SPECIALTY_STRIP.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="p-4 flex flex-col items-center text-center justify-start gap-2.5 hover:bg-[#F7F5EE]/70 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-white border border-[#D6DDD5] flex items-center justify-center text-[#0F3D29]">
                  <Icon className="w-4 h-4" strokeWidth={1.8} />
                </div>
                <span className="text-xs font-medium text-[#1A211D] leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE DR. BEDEKAR? STRIP */}
      <section className="bg-[#EFECE2] border-y border-[#D6DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Dark Green Slanted Left Badge */}
            <div className="lg:col-span-3 -mx-4 sm:-mx-6 lg:mx-0">
              <div
                className="bg-[#0F3D29] text-white h-full px-6 py-8 flex flex-col justify-center lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]"
              >
                <h2 className="text-2xl font-bold leading-snug text-white">
                  Why Choose
                  <br />
                  Dr. Bedekar?
                </h2>
                <div className="w-10 h-0.5 bg-[#E5CE9E] mt-3" />
              </div>
            </div>

            {/* 4 Divider-Separated Items */}
            <div className="lg:col-span-9 py-7 lg:pl-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D6DDD5]">
              {WHY_CHOOSE_ITEMS.map(({ title, description, icon: Icon }) => (
                <div
                  key={title}
                  className="lg:px-5 flex flex-col items-center text-center"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F7F5EE] border border-[#E5CE9E] flex items-center justify-center text-[#0F3D29] mb-3 shadow-2xs">
                    <Icon className="w-5 h-5" strokeWidth={1.7} />
                  </div>
                  <h3 className="font-sans text-sm font-bold text-[#1A211D] mb-1">
                    {title}
                  </h3>
                  <p className="text-xs text-[#1A211D]/75 leading-relaxed">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SPLIT SECTION — CONSULTATION RATES & PACKAGES + CONSULTATION LOCATIONS */}
      <section className="relative overflow-hidden py-12 lg:py-16">
        {/* Subtle botanical leaf decoration at bottom-left edge */}
        <img
          src={botanicalLeaf}
          alt="Botanical leaf decorative edge accent"
          className="hidden md:block absolute -left-8 bottom-0 w-60 opacity-70 pointer-events-none select-none"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Card: Consultation Rates & Packages */}
            <div className="lg:col-span-7 bg-[#FBF9F4] rounded-2xl border border-[#D6DDD5] shadow-md overflow-hidden">
              <div className="bg-[#0F3D29] text-white px-6 py-4 flex items-center justify-center gap-2.5">
                <Tag className="w-5 h-5 text-[#E5CE9E]" />
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Consultation Rates &amp; Packages
                </h2>
              </div>

              <div className="p-6">
                <ul className="divide-y divide-[#D6DDD5]">
                  {rates.packages.map((pkg) => (
                    <li
                      key={pkg.id}
                      className="py-3.5 flex items-center justify-between gap-4 text-sm sm:text-[15px]"
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#144A33]/75 ring-4 ring-[#EFECE2] shrink-0" />
                        <span className="font-medium text-[#1A211D]">{pkg.name}</span>
                      </div>
                      <span className="font-bold text-[#0F3D29] whitespace-nowrap">
                        {pkg.displayPrice}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Footer Notes */}
                <div className="mt-5 bg-[#EFECE2]/85 border border-[#D6DDD5] rounded-xl px-4 py-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#1A211D]/85">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#0F3D29] shrink-0" />
                    <span>Transparent Pricing</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CalendarCheck className="w-4 h-4 text-[#0F3D29] shrink-0" />
                    <span>Prior Appointment Recommended</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-[#0F3D29] shrink-0" />
                    <span>In-Clinic &amp; Online Consultation Available</span>
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => onBookClick()}
                    className="bg-[#0F3D29] hover:bg-[#144A33] text-white font-semibold text-sm px-7 py-3 rounded-lg inline-flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4 text-[#E5CE9E]" />
                    <span>Book an Appointment</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Consultation Locations */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5 pb-1">
                <MapPin className="w-5 h-5 text-[#0F3D29]" />
                <h2 className="text-2xl font-bold text-[#0F3D29]">
                  Consultation Locations
                </h2>
              </div>

              <div className="space-y-4">
                {clinicInfo.locations.map((loc, index) => {
                  const LocIcon = LOCATION_ICONS[index % LOCATION_ICONS.length];
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() =>
                        onBookClick(locationBookingNames[loc.id] || loc.name)
                      }
                      className="w-full text-left bg-[#FBF9F4] hover:bg-[#EFECE2]/65 border border-[#D6DDD5] hover:border-[#0F3D29]/45 rounded-xl p-4 flex items-center justify-between gap-4 transition-all group cursor-pointer shadow-2xs"
                    >
                      <div className="flex items-start gap-3.5">
                        <div className="w-10 h-10 rounded-lg bg-[#EFECE2] border border-[#D6DDD5] flex items-center justify-center text-[#0F3D29] shrink-0 mt-0.5">
                          <LocIcon className="w-5 h-5" strokeWidth={1.7} />
                        </div>
                        <div>
                          <h3 className="font-sans text-sm sm:text-base font-bold text-[#0F3D29]">
                            {loc.name}
                          </h3>
                          <p className="text-xs text-[#1A211D]/80 mt-1 leading-relaxed">
                            {loc.address}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0F3D29]/70 group-hover:translate-x-1 transition-transform shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RECOGNITIONS & MEMBERSHIPS STRIP */}
      <section className="bg-[#FBF9F4] border-t border-[#D6DDD5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-center">
            <div className="flex items-center gap-3 lg:border-r lg:border-[#D6DDD5] lg:pr-4">
              <div className="w-10 h-10 rounded-full bg-[#EFECE2] border border-[#E5CE9E] flex items-center justify-center text-[#0F3D29] shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <h2 className="font-sans text-sm font-bold text-[#0F3D29] leading-snug">
                Recognitions &amp;
                <br />
                Memberships
              </h2>
            </div>

            {clinicInfo.recognitions.map((rec, idx) => {
              const Icons = [Trophy, Medal, Users, Stethoscope];
              const RecIcon = Icons[idx % Icons.length];
              return (
                <div key={rec.id} className="flex items-start gap-3">
                  <RecIcon className="w-5 h-5 text-[#9C7D40] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-bold text-[#1A211D]">
                      {rec.title}
                    </div>
                    <div className="text-[11px] text-[#1A211D]/75 leading-snug mt-0.5">
                      {rec.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
