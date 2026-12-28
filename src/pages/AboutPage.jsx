import { Link } from 'react-router-dom';
import {
  Baby,
  BookOpen,
  Brain,
  Briefcase,
  Calendar,
  Check,
  ChevronRight,
  Frown,
  GraduationCap,
  HeartPulse,
  Medal,
  ShieldCheck,
  Stethoscope,
  Target,
  Trophy,
  UserCheck,
  Users,
  WineOff,
  Zap,
} from 'lucide-react';
import doctorPortrait from '../assets/doctor-portrait.jpg';
import clinicInterior from '../assets/clinic-interior.jpg';
import { doctorProfileData } from '../data/doctorProfileData';

const STAT_ICONS = {
  experience: Calendar,
  patients: Users,
  expertise: Stethoscope,
  ethics: ShieldCheck,
};

const CONDITION_ICONS = {
  anxiety: Brain,
  depression: Frown,
  'stress-anger': Zap,
  relationship: Users,
  'child-adolescent': Baby,
  addiction: WineOff,
  geriatric: UserCheck,
  'trauma-grief': HeartPulse,
  learning: BookOpen,
};

const AWARD_ICONS = [Trophy, Medal, Users, Stethoscope];

function ConditionIcon({ id }) {
  if (id === 'sexual-health') {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        className="w-6 h-6 text-[#0F3D29]"
        aria-hidden="true"
      >
        <circle cx="14" cy="19" r="6" stroke="currentColor" strokeWidth="2" />
        <path
          d="M14 25v6M11 28.5h6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="22" cy="13.5" r="6" stroke="currentColor" strokeWidth="2" />
        <path
          d="M26.5 9L31 4.5M26 4.5h5v5"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  const Icon = CONDITION_ICONS[id] || Brain;
  return <Icon className="w-6 h-6 text-[#0F3D29]" strokeWidth={1.7} />;
}

export default function AboutPage() {
  const { breadcrumb, hero, meetDoctor, credentials, conditions, awards, approach } =
    doctorProfileData;

  return (
    <div className="bg-[#F7F5EE] text-[#1A211D]">
      {/* 2. PAGE HERO BANNER */}
      <section className="relative overflow-hidden bg-[#0F3D29] text-white">
        {/* Right-side consultation-office still life (bookshelf, books, greenery & warm lamp) */}
        <div
          className="hidden md:block absolute inset-y-0 right-0 w-[46%] lg:w-[42%] pointer-events-none select-none"
          aria-hidden="true"
        >
          <img
            src={clinicInterior}
            alt=""
            className="w-full h-full object-cover object-right opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D29] via-[#0F3D29]/65 to-[#0F3D29]/20" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 lg:py-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-3">
            <Link to="/" className="hover:text-[#E5CE9E] transition-colors">
              {breadcrumb.parent}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#E5CE9E]/80" />
            <span className="text-white font-medium">{breadcrumb.current}</span>
          </nav>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-white tracking-tight">
            {hero.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-white/85 max-w-2xl leading-relaxed">
            {hero.subtitle}
          </p>
        </div>
      </section>

      {/* 3. MEET THE DOCTOR (TWO-COLUMN SPLIT) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Portrait */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#D6DDD5] shadow-lg bg-[#EFECE2]">
              <img
                src={doctorPortrait}
                alt="Dr. Harish P. Bedekar, MBBS, MD – Psychiatry, Psychiatrist & Sexologist"
                className="w-full h-[380px] sm:h-[420px] object-cover object-top"
              />
            </div>
          </div>

          {/* Right Bio & 4 Stat Mini-Cards */}
          <div className="lg:col-span-7 space-y-4">
            <div>
              <div className="text-xs uppercase tracking-[0.14em] font-semibold text-[#144A33]">
                {meetDoctor.eyebrow}
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#0F3D29] mt-1">
                {meetDoctor.name}
              </h2>
              <p className="text-sm font-medium text-[#1A211D]/85 mt-1 pb-3 border-b border-[#D6DDD5]">
                {meetDoctor.subline}
              </p>
            </div>

            <div className="space-y-3 text-sm sm:text-[15px] text-[#1A211D]/85 leading-relaxed">
              {meetDoctor.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* 4 Compact Stat Mini-Cards */}
            <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {meetDoctor.stats.map((stat) => {
                const StatIcon = STAT_ICONS[stat.id] || ShieldCheck;
                return (
                  <div
                    key={stat.id}
                    className="bg-[#EFECE2] border border-[#D6DDD5] rounded-xl px-3 py-3.5 text-center flex flex-col items-center justify-center gap-1.5"
                  >
                    <StatIcon className="w-5 h-5 text-[#0F3D29]" strokeWidth={1.7} />
                    <div className="leading-tight">
                      <div className="text-xs sm:text-[13px] font-bold text-[#0F3D29]">
                        {stat.line1}
                      </div>
                      <div className="text-[11px] sm:text-xs text-[#1A211D]/80 font-medium">
                        {stat.line2}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CREDENTIALS ROW (3 EQUAL SAND/BEIGE CARDS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Qualifications & Registration */}
          <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#D6DDD5]">
              <GraduationCap className="w-6 h-6 text-[#0F3D29] shrink-0" strokeWidth={1.7} />
              <h2 className="text-lg sm:text-xl font-bold text-[#0F3D29]">
                Qualifications &amp; Registration
              </h2>
            </div>
            <ul className="space-y-3.5">
              {credentials.qualifications.map((item) => (
                <li key={item.degree} className="flex items-start gap-2.5">
                  <span
                    className="w-2 h-2 rounded-full bg-[#144A33] mt-1.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-xs sm:text-[13.5px] leading-snug">
                    <div className="font-bold text-[#1A211D]">{item.degree}</div>
                    <div className="text-[#1A211D]/80 mt-0.5">{item.detail}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Professional Experience */}
          <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#D6DDD5]">
              <Briefcase className="w-6 h-6 text-[#0F3D29] shrink-0" strokeWidth={1.7} />
              <h2 className="text-lg sm:text-xl font-bold text-[#0F3D29]">
                Professional Experience
              </h2>
            </div>
            <p className="text-xs sm:text-[13.5px] text-[#1A211D]/85 leading-relaxed">
              {credentials.experienceText}
            </p>
          </div>

          {/* Card 3: Areas of Specialisation */}
          <div className="bg-[#EFECE2] border border-[#D6DDD5] rounded-2xl p-6 shadow-2xs">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-[#D6DDD5]">
              <Target className="w-6 h-6 text-[#0F3D29] shrink-0" strokeWidth={1.7} />
              <h2 className="text-lg sm:text-xl font-bold text-[#0F3D29]">
                Areas of Specialisation
              </h2>
            </div>
            <ul className="space-y-2.5">
              {credentials.specialisations.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-[#1A211D]/85"
                >
                  <Check
                    className="w-4 h-4 text-[#144A33] mt-0.5 shrink-0"
                    strokeWidth={2.3}
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. CONDITIONS & CONCERNS TREATED */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="text-center mb-7">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden sm:block h-px w-20 md:w-36 bg-[#D6DDD5]" aria-hidden="true" />
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F3D29]">
              {conditions.heading}
            </h2>
            <span className="hidden sm:block h-px w-20 md:w-36 bg-[#D6DDD5]" aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-sm text-[#1A211D]/80 mt-2">
            {conditions.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {conditions.items.map((item) => (
            <div
              key={item.id}
              className="bg-[#EFECE2] border border-[#D6DDD5] rounded-xl p-5 text-center flex flex-col items-center justify-start gap-2.5 hover:border-[#0F3D29]/40 transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-[#FBF9F4] border border-[#D6DDD5] flex items-center justify-center">
                <ConditionIcon id={item.id} />
              </div>
              <h3 className="font-sans text-sm font-bold text-[#1A211D] leading-snug">
                {item.title}
              </h3>
              <p className="text-xs text-[#1A211D]/75 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. AWARDS & PROFESSIONAL MEMBERSHIPS STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-[#0F3D29] text-white rounded-2xl px-6 py-6 shadow-md">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 items-center lg:divide-x lg:divide-white/15">
            <div className="flex items-center gap-3 lg:pr-4">
              <Trophy className="w-7 h-7 text-[#E5CE9E] shrink-0" strokeWidth={1.7} />
              <h2 className="font-sans text-sm sm:text-base font-bold text-white leading-snug">
                Awards &amp;
                <br />
                Professional
                <br />
                Memberships
              </h2>
            </div>

            {awards.map((award, idx) => {
              const AwardIcon = AWARD_ICONS[idx % AWARD_ICONS.length];
              return (
                <div key={award.id} className="flex items-start gap-3 lg:pl-4">
                  <div className="w-9 h-9 rounded-full border border-[#E5CE9E]/55 flex items-center justify-center text-[#E5CE9E] shrink-0 mt-0.5">
                    <AwardIcon className="w-4 h-4" strokeWidth={1.8} />
                  </div>
                  <div>
                    <div className="text-xs sm:text-[13px] font-bold text-white">
                      {award.title}
                    </div>
                    <div className="text-[11px] text-white/80 leading-snug mt-0.5">
                      {award.subtitle}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. MY APPROACH TO CARE (FULL-WIDTH 3-PART SPLIT BAND) */}
      <section className="bg-[#FBF9F4] border-t border-[#D6DDD5] relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left: Calm clinic interior / warm lamp photo */}
          <div className="lg:col-span-3 relative min-h-[200px] lg:min-h-[230px]">
            <img
              src={clinicInterior}
              alt="Calm, warmly lit counselling room with armchair, table lamp, and indoor plants"
              className="w-full h-full object-cover"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-r from-transparent to-[#FBF9F4]"
              aria-hidden="true"
            />
          </div>

          {/* Center: Approach heading + paragraph */}
          <div className="lg:col-span-5 px-6 sm:px-8 py-8 lg:py-10 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F3D29] mb-3">
              {approach.heading}
            </h2>
            <p className="text-sm text-[#1A211D]/85 leading-relaxed">
              {approach.paragraph}
            </p>
          </div>

          {/* Right: Italic serif quote with decorative quote marks */}
          <div className="lg:col-span-4 px-6 sm:px-8 py-8 lg:py-10 lg:border-l lg:border-[#D6DDD5] flex items-center">
            <blockquote className="relative">
              <span
                className="font-serif-display text-4xl leading-none text-[#C6AE7A] select-none mr-1"
                aria-hidden="true"
              >
                &ldquo;
              </span>
              <span className="font-serif-display italic text-lg sm:text-xl text-[#0F3D29] leading-relaxed">
                {approach.quote}
              </span>
              <span
                className="font-serif-display text-4xl leading-none text-[#C6AE7A] select-none ml-1 align-bottom"
                aria-hidden="true"
              >
                &rdquo;
              </span>
            </blockquote>
          </div>
        </div>
      </section>
    </div>
  );
}
