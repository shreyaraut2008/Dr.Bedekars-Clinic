import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import brandMark from '../assets/brand-mark.svg';

export default function Navbar({ onBookClick }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm transition-colors pb-1 border-b-2 ${
      isActive
        ? 'border-[#0F3D29] text-[#0F3D29] font-semibold'
        : 'border-transparent text-[#1A211D]/85 hover:text-[#0F3D29] font-medium'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F4]/95 backdrop-blur-sm border-b border-[#D6DDD5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Brand */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={brandMark}
              alt="Dr. Harish P. Bedekar Clinic Logo"
              className="w-10 h-10 object-contain transition-transform group-hover:scale-105"
            />
            <div className="leading-tight">
              <div className="text-base sm:text-lg font-bold text-[#0F3D29] tracking-tight">
                Dr. Harish P. Bedekar
              </div>
              <div className="text-xs text-[#1A211D]/75 font-medium">
                Psychiatrist &amp; Sexologist
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Dr. Bedekar
            </NavLink>
            <a
              href="#focus-areas"
              onClick={(e) => handleSectionLink(e, 'focus-areas')}
              className="text-sm font-medium text-[#1A211D]/85 hover:text-[#0F3D29] pb-1 border-b-2 border-transparent transition-colors"
            >
              Psychiatry
            </a>
            <a
              href="#focus-areas"
              onClick={(e) => handleSectionLink(e, 'focus-areas')}
              className="text-sm font-medium text-[#1A211D]/85 hover:text-[#0F3D29] pb-1 border-b-2 border-transparent transition-colors"
            >
              Sexology
            </a>
            <a
              href="#focus-areas"
              onClick={(e) => handleSectionLink(e, 'focus-areas')}
              className="text-sm font-medium text-[#1A211D]/85 hover:text-[#0F3D29] pb-1 border-b-2 border-transparent transition-colors"
            >
              Therapy
            </a>
            <NavLink to="/contact" className={navLinkClass}>
              Contact
            </NavLink>
          </nav>

          {/* Right Utility & CTA */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <div className="h-8 w-px bg-[#D6DDD5]" aria-hidden="true" />
            <a
              href="tel:+919004097064"
              className="flex items-center gap-2 text-left group"
            >
              <span className="w-8 h-8 rounded-full bg-[#EFECE2] flex items-center justify-center text-[#0F3D29] group-hover:bg-[#E5CE9E]/60 transition-colors">
                <Phone className="w-4 h-4" />
              </span>
              <span className="leading-tight">
                <span className="block text-[11px] uppercase tracking-wider text-[#1A211D]/65 font-medium">
                  Appointment
                </span>
                <span className="block text-sm font-semibold text-[#0F3D29]">
                  +91 90040 97064
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={() => onBookClick()}
              className="bg-[#0F3D29] hover:bg-[#144A33] text-white text-sm font-medium px-5 py-2.5 rounded-md shadow-sm transition-colors cursor-pointer"
            >
              Book Appointment
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-md text-[#0F3D29] hover:bg-[#EFECE2]"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D6DDD5] bg-[#FBF9F4] px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-2.5">
            <NavLink
              to="/"
              end
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#0F3D29] py-1"
            >
              Home
            </NavLink>
            <NavLink
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#1A211D] py-1"
            >
              About Dr. Bedekar
            </NavLink>
            <a
              href="#focus-areas"
              onClick={(e) => handleSectionLink(e, 'focus-areas')}
              className="text-sm font-medium text-[#1A211D] py-1"
            >
              Psychiatry &amp; Sexology &amp; Therapy
            </a>
            <NavLink
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#1A211D] py-1"
            >
              Contact
            </NavLink>
          </div>
          <div className="pt-3 border-t border-[#D6DDD5] flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
            <a
              href="tel:+919004097064"
              className="flex items-center gap-2 text-sm font-semibold text-[#0F3D29]"
            >
              <Phone className="w-4 h-4" />
              +91 90040 97064
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="bg-[#0F3D29] text-white text-sm font-medium px-4 py-2.5 rounded-md w-full sm:w-auto cursor-pointer"
            >
              Book Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
