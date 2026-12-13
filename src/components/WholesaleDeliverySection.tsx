import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  WHOLESALE_IMAGE,
  buildWhatsAppUrl,
  hasWhatsAppNumber,
} from '../config/business';
import { ImageWithFallback } from './ImageWithFallback';

interface WholesaleDeliverySectionProps {
  onRequestWholesaleQuote: () => void;
}

export function WholesaleDeliverySection({
  onRequestWholesaleQuote,
}: WholesaleDeliverySectionProps) {
  return (
    <section
      id="wholesale"
      className="scroll-mt-20 sm:scroll-mt-24 bg-forest text-cream py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold tracking-wide text-[#E6C27F] mb-3">
              Wholesale &amp; Delivery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Bulk Purchases, Retail Orders &amp; Delivery Enquiries
            </h2>
            <p className="mt-5 text-base leading-relaxed text-cream/90 max-w-xl">
              Customers can enquire directly with NNEDAL Global Resources regarding bulk
              purchases, wholesale pricing, retail orders, and available discounts.
            </p>
            <p className="mt-4 text-base leading-relaxed text-cream/90 max-w-xl">
              Delivery arrangements are also available for enquiry—reach out before visiting
              our shop at Daleko Market or to discuss delivery options for your order.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-cream/20">
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">
                  Wholesale &amp; Retail Enquiries
                </h3>
                <p className="text-sm leading-relaxed text-cream/85">
                  Enquire about retail purchases, bulk quantities, and discount availability
                  across rice, palm oil, groundnut oil, and foodstuff essentials.
                </p>
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white mb-1">
                  Delivery Arrangements
                </h3>
                <p className="text-sm leading-relaxed text-cream/85">
                  Ask our team about delivery availability and shop pickup arrangements when
                  making your enquiry.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Hello NNEDAL Global Resources, I would like to enquire about wholesale pricing, discounts, and delivery availability.'
                )}
                target={hasWhatsAppNumber ? '_blank' : undefined}
                rel={hasWhatsAppNumber ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-ink bg-[#E0B973] hover:bg-[#ECC98B] transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Enquire on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onRequestWholesaleQuote}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white border border-cream/35 hover:bg-white/10 transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Request Wholesale Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[260px] sm:min-h-[340px] rounded-xl overflow-hidden border border-cream/20 bg-forest-deep">
              <ImageWithFallback
                src={WHOLESALE_IMAGE.src}
                alt={WHOLESALE_IMAGE.alt}
                fallbackLabel="Wholesale & Retail Supply"
                className="w-full h-full object-cover aspect-[16/9] lg:aspect-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
