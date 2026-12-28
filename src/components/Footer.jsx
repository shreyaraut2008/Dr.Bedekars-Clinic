import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Clock, Link2, Mail, MapPin, Phone } from 'lucide-react';
import brandMark from '../assets/brand-mark.svg';
import techPotentiaLogo from '../assets/tech-potentia-logo.jpg';

export default function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#0B2D1E] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#F7F5EE] p-1 flex items-center justify-center shrink-0">
                <img
                  src={brandMark}
                  alt="Dr. Harish P. Bedekar Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="font-semibold text-base text-white">
                  Dr. Harish P. Bedekar
                </div>
                <div className="text-xs text-white/75">
                  Psychiatrist &amp; Sexologist
                </div>
              </div>
            </div>
          </div>

          {/* Location Clinics */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <MapPin className="w-4 h-4 text-[#E5CE9E]" />
              Location Clinics
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li className="flex items-start gap-2">
                <span className="text-[#E5CE9E] mt-0.5">•</span>
                <span>Pancure Clinic, Santacruz West</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E5CE9E] mt-0.5">•</span>
                <span>Holy Spirit Hospital, Andheri East</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-[#E5CE9E] mt-0.5">•</span>
                <span>AllCure SuperSpeciality Hospital, Jogeshwari East</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <Link2 className="w-4 h-4 text-[#E5CE9E]" />
              Quick Links
            </h3>
            <ul className="space-y-2 text-xs text-white/80">
              <li>
                <Link to="/about" className="hover:text-[#E5CE9E] transition-colors">
                  About Dr. Bedekar
                </Link>
              </li>
              <li>
                <a
                  href="#focus-areas"
                  onClick={(e) => handleSectionLink(e, 'focus-areas')}
                  className="hover:text-[#E5CE9E] transition-colors"
                >
                  Psychiatry
                </a>
              </li>
              <li>
                <a
                  href="#focus-areas"
                  onClick={(e) => handleSectionLink(e, 'focus-areas')}
                  className="hover:text-[#E5CE9E] transition-colors"
                >
                  Sexology
                </a>
              </li>
              <li>
                <a
                  href="#focus-areas"
                  onClick={(e) => handleSectionLink(e, 'focus-areas')}
                  className="hover:text-[#E5CE9E] transition-colors"
                >
                  Therapy
                </a>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E5CE9E] transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Appointment Line & Email */}
          <div className="space-y-4">
            <div>
              <h3 className="font-sans text-sm font-semibold text-white flex items-center gap-2 mb-1.5">
                <Phone className="w-4 h-4 text-[#E5CE9E]" />
                Appointment Line
              </h3>
              <a
                href="tel:+919004097064"
                className="text-xs text-white/85 hover:text-[#E5CE9E] transition-colors"
              >
                +91 90040 97064
              </a>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold text-white flex items-center gap-2 mb-1.5">
                <Mail className="w-4 h-4 text-[#E5CE9E]" />
                Email (Enquiry)
              </h3>
              <a
                href="mailto:info@drharishbedekar.com"
                className="text-xs text-white/85 hover:text-[#E5CE9E] transition-colors break-all"
              >
                info@drharishbedekar.com
              </a>
            </div>
          </div>

          {/* Consultation Hours */}
          <div>
            <h3 className="font-sans text-sm font-semibold text-white flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-[#E5CE9E]" />
              Consultation Hours
            </h3>
            <div className="space-y-2 text-xs text-white/80 leading-relaxed">
              <p>
                Tue &amp; Fri: 11:00 AM – 1:00 PM
                <br />
                (Holy Spirit Hospital)
              </p>
              <p>Other timings by appointment</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/15 bg-[#082216]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left text-xs text-white/75">
          <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-3">
            <p>© 2026 Dr. Harish P. Bedekar. All rights reserved.</p>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">•</span>
            <p>Maharashtra Medical Council Reg. No. 71086</p>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs tracking-wide text-[#D1C9B8]">
            <span>Made by</span>
            <a
              href="https://techpotentia.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 font-medium text-[#D1C9B8] hover:text-[#E5CE9E] transition-colors"
            >
              <img
                src={techPotentiaLogo}
                alt="Tech Potentia Logo"
                className="h-5 w-auto rounded-sm bg-white/95 px-1 py-0.5 opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all"
              />
              <span>Tech Potentia</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
