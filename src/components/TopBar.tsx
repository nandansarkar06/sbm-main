import { MapPin, Phone } from 'lucide-react';
import { siteData } from '../data/siteData';

export default function TopBar() {
  return (
    <div className="bg-[#d4b896] py-2 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-6 text-[#4c1824]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span className="hidden sm:inline">{siteData.clinic.address}</span>
          </div>
        </div>
        <a href={`tel:${siteData.clinic.phone}`} className="flex items-center gap-2 text-[#4c1824] font-semibold hover:underline">
          <Phone className="w-4 h-4" />
          {siteData.clinic.phone}
        </a>
      </div>
    </div>
  );
}
