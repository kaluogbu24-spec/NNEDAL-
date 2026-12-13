const PILLARS = [
  {
    number: '01.',
    title: 'Wholesale & Retail Availability',
    description:
      'We serve both individual retail customers and wholesale buyers. You can enquire about single-item purchases, bulk orders, and available discounts.',
  },
  {
    number: '02.',
    title: 'Convenient Customer Enquiries',
    description:
      'Reach out by phone, WhatsApp, or our enquiry form to check current product availability and discuss pricing before visiting or ordering.',
  },
  {
    number: '03.',
    title: 'Delivery Availability',
    description:
      'Delivery arrangements are available upon enquiry for both retail purchases and wholesale orders.',
  },
  {
    number: '04.',
    title: 'Daleko Market, Mushin, Lagos',
    description:
      'Visit us directly at Shop 135–136, Daleko Market, Mushin, Lagos, Nigeria for in-person foodstuff shopping and wholesale enquiries.',
  },
] as const;

export function WhyChooseSection() {
  return (
    <section
      id="why-choose"
      className="scroll-mt-20 sm:scroll-mt-24 bg-cream py-16 sm:py-20 lg:py-24 border-b border-forest/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#7E5B24] mb-2">
              Why Choose NNEDAL
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink text-balance">
              Practical Foodstuff Supply in Mushin, Lagos
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal">
              Straightforward service and direct communication for household shoppers and
              wholesale buyers alike.
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="pt-6 border-t border-forest/20"
                >
                  <p className="font-display text-lg font-bold text-[#7E5B24] tabular-nums mb-2">
                    {pillar.number}
                  </p>
                  <h3 className="font-display text-xl font-bold text-ink mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-charcoal">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
