import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  BUSINESS_CONFIG,
  HERO_IMAGE,
  buildWhatsAppUrl,
  hasWhatsAppNumber,
} from '../config/business';
import { ImageWithFallback } from './ImageWithFallback';

export function Hero() {
  return (
    <section
      id="home"
      className="scroll-mt-20 sm:scroll-mt-24 bg-cream border-b border-forest/10 py-12 sm:py-16 lg:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#7E5B24] mb-4">
              {BUSINESS_CONFIG.name}
              <span className="mx-2 text-forest/35" aria-hidden="true">
                ·
              </span>
              Daleko Market, Lagos
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-bold leading-[1.08] tracking-tight text-ink text-balance max-w-xl">
              {BUSINESS_CONFIG.tagline}
            </h1>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-charcoal max-w-xl">
              Your trusted destination for rice, palm oil, groundnut oil and other food
              essentials, available for retail and wholesale purchases.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-ivory bg-forest hover:bg-forest-deep transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <span>Explore Products</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href={buildWhatsAppUrl(
                  'Hello NNEDAL Global Resources, I would like to enquire about your foodstuff products.'
                )}
                target={hasWhatsAppNumber ? '_blank' : undefined}
                rel={hasWhatsAppNumber ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-forest bg-ivory border border-forest/25 hover:border-forest hover:bg-cream-soft transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
              >
                <MessageCircle className="w-4 h-4 text-[#7E5B24]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="mt-10 pt-6 border-t border-forest/15 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-charcoal">
              <span>Wholesale &amp; Retail</span>
              <span className="text-forest/35" aria-hidden="true">
                ·
              </span>
              <span>Delivery Available on Enquiry</span>
              <span className="text-forest/35" aria-hidden="true">
                ·
              </span>
              <span>Discounts Available</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden border border-forest/15 bg-cream-soft">
              <ImageWithFallback
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                fallbackLabel="Quality Foodstuff Essentials"
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
