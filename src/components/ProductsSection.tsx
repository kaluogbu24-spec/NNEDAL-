import { ArrowUpRight, MessageCircle } from 'lucide-react';
import {
  PRODUCT_CATEGORIES,
  ProductCategory,
  buildWhatsAppUrl,
  hasWhatsAppNumber,
} from '../config/business';
import { ImageWithFallback } from './ImageWithFallback';

interface ProductsSectionProps {
  onSelectProduct: (productName: string) => void;
}

export function ProductsSection({ onSelectProduct }: ProductsSectionProps) {
  const handleEnquire = (category: ProductCategory) => {
    onSelectProduct(category.name);
  };

  return (
    <section
      id="products"
      className="scroll-mt-20 sm:scroll-mt-24 bg-cream-soft py-16 sm:py-20 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#7E5B24] mb-2">
              Our Product Categories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink text-balance">
              Essential Foodstuff for Homes &amp; Trade
            </h2>
          </div>

          <p className="text-sm sm:text-base text-charcoal max-w-md leading-relaxed">
            Available for retail shopping and wholesale enquiries. Contact us directly to
            confirm current availability and pricing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {PRODUCT_CATEGORIES.map((category) => (
            <article
              key={category.id}
              className="group flex flex-col bg-ivory border border-forest/15 rounded-xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-cream border-b border-forest/10">
                <ImageWithFallback
                  src={category.imageSrc}
                  alt={category.imageAlt}
                  fallbackLabel={category.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-col flex-1 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-medium text-[#7E5B24] mb-1.5">
                  <span>{category.eyebrow}</span>
                  <span className="text-forest/35" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-charcoal">{category.availabilityNote}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-ink mb-2.5">
                  {category.name}
                </h3>

                <p className="text-sm leading-relaxed text-charcoal mb-6">
                  {category.description}
                </p>

                <div className="mt-auto pt-4 border-t border-forest/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => handleEnquire(category)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-ivory bg-forest hover:bg-forest-deep transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <span>Request Price</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello NNEDAL Global Resources, I would like to enquire about ${category.name}.`
                    )}
                    target={hasWhatsAppNumber ? '_blank' : undefined}
                    rel={hasWhatsAppNumber ? 'noopener noreferrer' : undefined}
                    aria-label={`Enquire about ${category.name} on WhatsApp`}
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-semibold text-forest hover:text-[#7E5B24] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest rounded-sm"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
