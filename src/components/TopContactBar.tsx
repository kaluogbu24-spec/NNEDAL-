import { MapPin, MessageCircle, Phone } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  buildPhoneHref,
  buildWhatsAppUrl,
  hasPhoneNumber,
  hasWhatsAppNumber,
} from '../config/business';

export function TopContactBar() {
  const phoneHref = buildPhoneHref();
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="bg-forest text-cream text-xs sm:text-sm border-b border-forest-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
        <div className="flex items-center gap-2 text-cream/95 min-w-0">
          <MapPin className="w-4 h-4 text-[#DFB873] shrink-0" aria-hidden="true" />
          <span className="truncate font-medium tracking-wide">
            {BUSINESS_CONFIG.address}
          </span>
        </div>

        <div className="flex items-center gap-4 sm:gap-6 shrink-0">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 text-cream/95 hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded-sm py-1"
            aria-label={
              hasPhoneNumber
                ? `Call NNEDAL Global Resources at ${BUSINESS_CONFIG.phoneDisplay}`
                : 'Contact us for enquiries'
            }
          >
            <Phone className="w-3.5 h-3.5 text-[#DFB873]" aria-hidden="true" />
            <span>{hasPhoneNumber ? BUSINESS_CONFIG.phoneDisplay : 'Call Us'}</span>
          </a>

          <span className="h-3.5 w-px bg-cream/25" aria-hidden="true" />

          <a
            href={whatsappUrl}
            target={hasWhatsAppNumber ? '_blank' : undefined}
            rel={hasWhatsAppNumber ? 'noopener noreferrer' : undefined}
            className="inline-flex items-center gap-1.5 font-medium text-[#F3D49B] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded-sm py-1"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
