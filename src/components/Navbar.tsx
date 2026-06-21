import { useState, useEffect } from 'react';
import { Menu, X, Heart, ChevronDown, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import { siteData } from '../data/siteData';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services', hasDropdown: false },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Patient Education', href: '#faq' },
  { label: 'My Gallery', href: '#gallery' },
  { label: 'Blogs', href: '#blogs' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-[#4c1824]/95 backdrop-blur-md shadow-lg py-2'
          : 'bg-[#4c1824] py-3'
      )}
    >
      <div className="sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              <Heart
                className="w-10 h-10 text-[#d4b896]"
                fill="currentColor"
                fillOpacity={0.3}
              />
            </div>
            <div className="flex flex-col">
              <span className="text-white text-lg font-bold leading-tight">
                Dr. Sameer Chauhan
              </span>
              <span className="text-white/70 text-[10px] font-medium tracking-wider uppercase">
                Cardiothoracic and Vascular Surgeon
              </span>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="text-white/90 text-sm font-medium hover:text-[#d4b896] transition-colors flex items-center gap-1"
              >
                {link.label}
                {link.hasDropdown && <ChevronDown className="w-3 h-3" />}
              </a>
            ))}
          </div>

          {/* CTA */}
          <a
            href={`tel:${siteData.clinic.phone}`}
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-[#d4b896] text-[#4c1824] rounded-md text-sm font-bold hover:bg-[#c4a04d] transition-all"
          >
            Book Appointment <Phone className="w-4 h-4" />
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-white"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          'lg:hidden absolute top-full left-0 right-0 bg-[#4c1824] shadow-xl overflow-hidden transition-all duration-300',
          isOpen ? 'max-h-[500px] opacity-100 py-4' : 'max-h-0 opacity-0'
        )}
      >
        <div className="px-4 space-y-1">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(link.href);
              }}
              className="block px-4 py-3 text-white/90 font-medium rounded-lg hover:bg-white/10 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href={`tel:${siteData.clinic.phone}`}
            className="flex items-center justify-center gap-2 w-full px-4 py-3 mt-2 bg-[#d4b896] text-[#4c1824] rounded-lg font-bold"
          >
            <Phone className="w-4 h-4" />
            Book Appointment
          </a>
        </div>
      </div>
    </nav>
  );
}
