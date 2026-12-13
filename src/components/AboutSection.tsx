import { BUSINESS_CONFIG } from '../config/business';

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 sm:scroll-mt-24 bg-cream py-16 sm:py-20 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-[#7E5B24] mb-2">
              About Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink text-balance">
              Serving Retail Customers &amp; Wholesale Buyers in Lagos
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-5 text-base leading-relaxed text-charcoal">
            <p>
              <strong className="font-semibold text-ink">
                {BUSINESS_CONFIG.name}
              </strong>{' '}
              is a Nigerian foodstuff supplier located at Shop 135–136, Daleko Market,
              Mushin, Lagos. We supply rice, palm oil, groundnut oil, and other everyday
              foodstuff essentials.
            </p>
            <p>
              We welcome enquiries from both retail customers shopping for household needs
              and wholesale buyers purchasing in larger quantities. Delivery arrangements
              and customer discounts are available upon enquiry.
            </p>

            <dl className="mt-8 pt-8 border-t border-forest/15 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <dt className="text-xs font-semibold tracking-wide text-[#7E5B24]">
                  Products Supplied
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">
                  Rice, Palm Oil, Groundnut Oil &amp; Essentials
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-[#7E5B24]">
                  Services Available
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">
                  Wholesale, Retail, Delivery &amp; Discounts
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold tracking-wide text-[#7E5B24]">
                  Market Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ink">
                  {BUSINESS_CONFIG.address}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
