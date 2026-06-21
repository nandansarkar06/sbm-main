import { Heart, Phone, Mail, MapPin, Instagram, Youtube, Linkedin } from 'lucide-react';
import { siteData } from '../data/siteData';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const services = [
  'Adult Cardiac Surgery',
  'Minimally Invasive Surgery',
  'Robotic Cardiac Surgery',
  'Heart & Lung Transplants',
  'TAVI / TAVR Procedures',
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#4c1824] text-white">
      {/* CTA Banner */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold mb-2">Need Urgent Cardiac Care?</h3>
              <p className="text-white/60">
                Call us now for immediate consultation and appointment booking.
              </p>
            </div>
            <a
              href={`tel:${siteData.clinic.phone}`}
              className="flex items-center gap-3 px-8 py-4 bg-[#d4b896] text-[#4c1824] rounded-lg font-bold text-lg hover:bg-[#c4a04d] transition-all"
            >
              <Phone className="w-6 h-6" />
              {siteData.clinic.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Heart className="w-7 h-7 text-[#d4b896]" fill="currentColor" fillOpacity={0.3} />
              <span className="text-xl font-bold">S.B.M.</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Advanced cardiothoracic and vascular care led by Dr. Sameer Chauhan. Your heart health is our priority.
            </p>
            <div className="flex gap-3">
              <a
                href={siteData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#d4b896] hover:text-[#4c1824] transition-all"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={siteData.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#d4b896] hover:text-[#4c1824] transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href={siteData.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:bg-[#d4b896] hover:text-[#4c1824] transition-all"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className="text-white/60 hover:text-[#d4b896] transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-3">
              {services.map((service, i) => (
                <li key={i}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick('#services');
                    }}
                    className="text-white/60 hover:text-[#d4b896] transition-colors text-sm"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#d4b896] mt-1 flex-shrink-0" />
                <a href={`tel:${siteData.clinic.phone}`} className="text-white/60 hover:text-white text-sm transition-colors">
                  {siteData.clinic.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#d4b896] mt-1 flex-shrink-0" />
                <a href={`mailto:${siteData.clinic.email}`} className="text-white/60 hover:text-white text-sm transition-colors">
                  {siteData.clinic.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#d4b896] mt-1 flex-shrink-0" />
                <span className="text-white/60 text-sm">{siteData.clinic.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
            <p>&copy; {new Date().getFullYear()} S.B.M. Heart Lung Clinic. All rights reserved.</p>
            <p>
              Designed with <Heart className="w-3 h-3 inline text-[#d4b896]" /> for better healthcare
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
