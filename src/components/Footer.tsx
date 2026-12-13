import {
  BUSINESS_CONFIG,
  NAV_LINKS,
  buildPhoneHref,
  buildWhatsAppUrl,
  hasPhoneNumber,
  hasWhatsAppNumber,
} from '../config/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-cream border-t border-cream/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-cream/15">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white">
              {BUSINESS_CONFIG.name}
            </p>
            <p className="mt-2 text-sm font-medium text-[#E6C27F]">
              {BUSINESS_CONFIG.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/80 max-w-sm">
              Wholesale and retail supplier of rice, palm oil, groundnut oil, and everyday
              foodstuff essentials in Mushin, Lagos.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-cream/80 hover:text-white transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3 text-sm">
            <h3 className="font-sans text-sm font-semibold text-white mb-4">
              Shop &amp; Contact Details
            </h3>
            <p className="text-cream/85 leading-relaxed">
              {BUSINESS_CONFIG.fullAddress}
            </p>
            <p>
              <span className="text-cream/65">Phone: </span>
              {hasPhoneNumber ? (
                <a
                  href={buildPhoneHref()}
                  className="text-cream/90 hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              ) : (
                <a
                  href="#contact"
                  className="text-cream/90 hover:text-white transition-colors"
                >
                  {BUSINESS_CONFIG.phoneDisplay}
                </a>
              )}
            </p>
            <p>
              <span className="text-cream/65">WhatsApp: </span>
              {hasWhatsAppNumber ? (
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/90 hover:text-white transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              ) : (
                <a
                  href="#contact"
                  className="text-cream/90 hover:text-white transition-colors"
                >
                  {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              )}
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-cream/70">
          <p>
            &copy; {currentYear} {BUSINESS_CONFIG.name}. All rights reserved.
          </p>
          <p>{BUSINESS_CONFIG.address}</p>
        </div>
      </div>
    </footer>
  );
}
