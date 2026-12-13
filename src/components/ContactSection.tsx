import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Info,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  PRODUCT_CATEGORIES,
  buildPhoneHref,
  buildWhatsAppUrl,
  hasPhoneNumber,
  hasWhatsAppNumber,
} from '../config/business';

interface ContactSectionProps {
  selectedProduct: string;
  enquiryTriggerCount: number;
}

interface FormErrors {
  name?: string;
  phone?: string;
  product?: string;
  message?: string;
}

export interface EnquiryPayload {
  name: string;
  phone: string;
  product: string;
  message: string;
}

const PRODUCT_OPTIONS = [
  ...PRODUCT_CATEGORIES.map((c) => c.name),
  'Wholesale / Bulk Order',
];

/**
 * Placeholder submission hook for future backend API or WhatsApp API integration.
 * Replace this implementation when a live submission endpoint is connected.
 */
async function prepareEnquiryForSubmission(
  payload: EnquiryPayload
): Promise<{ connected: boolean; payload: EnquiryPayload }> {
  return {
    connected: false,
    payload,
  };
}

export function ContactSection({
  selectedProduct,
  enquiryTriggerCount,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [product, setProduct] = useState(PRODUCT_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedEnquiry, setValidatedEnquiry] =
    useState<EnquiryPayload | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);
  const [enquiryCopied, setEnquiryCopied] = useState(false);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (enquiryTriggerCount > 0 && selectedProduct) {
      setProduct(selectedProduct);
      setValidatedEnquiry(null);
      setErrors({});
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [selectedProduct, enquiryTriggerCount]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedPhone = phone.trim();
    const trimmedMessage = message.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Please enter a valid phone number (between 7 and 15 digits).';
    }

    if (!product) {
      nextErrors.product = 'Please select a product or order type.';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please include a brief message (at least 10 characters) about your enquiry.';
    }

    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await prepareEnquiryForSubmission({
        name: name.trim(),
        phone: phone.trim(),
        product,
        message: message.trim(),
      });
      setValidatedEnquiry(result.payload);
      setEnquiryCopied(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditForm = () => {
    setValidatedEnquiry(null);
    setEnquiryCopied(false);
  };

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.fullAddress);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(false);
    }
  };

  const formattedEnquiryText = validatedEnquiry
    ? `Hello NNEDAL Global Resources,\nName: ${validatedEnquiry.name}\nPhone: ${validatedEnquiry.phone}\nProduct of Interest: ${validatedEnquiry.product}\nEnquiry: ${validatedEnquiry.message}`
    : '';

  const handleCopyEnquiry = async () => {
    if (!formattedEnquiryText) return;
    try {
      await navigator.clipboard.writeText(formattedEnquiryText);
      setEnquiryCopied(true);
      window.setTimeout(() => setEnquiryCopied(false), 2500);
    } catch {
      setEnquiryCopied(false);
    }
  };

  const phoneHref = buildPhoneHref();
  const whatsappHref = buildWhatsAppUrl();
  const enquiryWhatsAppUrl = buildWhatsAppUrl(formattedEnquiryText);

  return (
    <section
      id="contact"
      className="scroll-mt-20 sm:scroll-mt-24 bg-cream-soft py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#7E5B24] mb-2">
            Contact Us
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-ink text-balance">
            Visit Our Shop or Send an Enquiry
          </h2>
          <p className="mt-3 text-base leading-relaxed text-charcoal">
            Reach out for retail prices, wholesale enquiries, discounts, or delivery
            arrangements.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-ivory border border-forest/15 rounded-xl p-6 sm:p-7 space-y-6">
              <div>
                <h3 className="font-display text-lg font-bold text-ink mb-2 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-[#7E5B24] shrink-0" aria-hidden="true" />
                  <span>Shop Location</span>
                </h3>
                <p className="text-sm sm:text-base text-charcoal leading-relaxed">
                  {BUSINESS_CONFIG.fullAddress}
                </p>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-[#7E5B24] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest rounded-sm py-1"
                >
                  {addressCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-forest" aria-hidden="true" />
                      <span>Address copied to clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy shop address</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-5 border-t border-forest/10 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-[#7E5B24] mb-1">
                    Phone Contact
                  </p>
                  {hasPhoneNumber ? (
                    <a
                      href={phoneHref}
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink hover:text-forest transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest rounded-sm"
                    >
                      <Phone className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                      <span className="tabular-nums">
                        {BUSINESS_CONFIG.phoneDisplay}
                      </span>
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink">
                      <Phone className="w-4 h-4 text-forest shrink-0" aria-hidden="true" />
                      <span>{BUSINESS_CONFIG.phoneDisplay}</span>
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#7E5B24] mb-1">
                    WhatsApp Enquiries
                  </p>
                  {hasWhatsAppNumber ? (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink hover:text-forest transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest rounded-sm"
                    >
                      <MessageCircle
                        className="w-4 h-4 text-forest shrink-0"
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">
                        {BUSINESS_CONFIG.whatsappDisplay}
                      </span>
                    </a>
                  ) : (
                    <p className="inline-flex items-center gap-2 text-sm sm:text-base font-medium text-ink">
                      <MessageCircle
                        className="w-4 h-4 text-forest shrink-0"
                        aria-hidden="true"
                      />
                      <span>{BUSINESS_CONFIG.whatsappDisplay}</span>
                    </p>
                  )}
                </div>
              </div>

              {(hasWhatsAppNumber || hasPhoneNumber) && (
                <div className="pt-5 border-t border-forest/10 flex flex-wrap gap-3">
                  {hasWhatsAppNumber && (
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-ivory bg-forest hover:bg-forest-deep transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Chat on WhatsApp</span>
                    </a>
                  )}
                  {hasPhoneNumber && (
                    <a
                      href={phoneHref}
                      className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-forest bg-cream border border-forest/20 hover:border-forest transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Shop</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Real Google Maps Embed or Directions Card (never a fake map) */}
            <div className="bg-ivory border border-forest/15 rounded-xl overflow-hidden">
              {BUSINESS_CONFIG.googleMapsEmbedUrl ? (
                <iframe
                  title="NNEDAL Global Resources Location Map"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-64 border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              ) : (
                <div className="p-6 sm:p-7 space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-5 h-5 text-[#7E5B24] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        Directions to Our Shop
                      </h3>
                      <p className="mt-1 text-sm text-charcoal leading-relaxed">
                        {BUSINESS_CONFIG.fullAddress}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-charcoal/85 leading-relaxed">
                    Open Google Maps for market directions, or configure a Google Maps
                    embed URL in the site settings to display an interactive map here.
                  </p>

                  <a
                    href={BUSINESS_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-forest bg-cream border border-forest/20 hover:border-forest transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-ivory border border-forest/15 rounded-xl p-6 sm:p-8 lg:p-10">
              {validatedEnquiry ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-2 space-y-6"
                >
                  <div className="bg-cream border border-gold/40 rounded-lg p-4 sm:p-5 flex items-start gap-3">
                    <Info
                      className="w-5 h-5 text-[#7E5B24] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-display text-xl font-bold text-ink">
                        Online Form Not Connected Yet
                      </h3>
                      <p className="mt-1.5 text-sm text-charcoal leading-relaxed">
                        Your inputs have been validated, but this form is not yet connected
                        to an automated backend submission service—so your enquiry has not
                        been sent automatically. Please use WhatsApp or copy your message
                        below to reach us directly.
                      </p>
                    </div>
                  </div>

                  <dl className="bg-cream-soft border border-forest/15 rounded-lg p-5 space-y-3 text-sm">
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
                      <dt className="font-semibold text-ink">Name</dt>
                      <dd className="text-charcoal">{validatedEnquiry.name}</dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-forest/10">
                      <dt className="font-semibold text-ink">Phone Number</dt>
                      <dd className="text-charcoal tabular-nums">
                        {validatedEnquiry.phone}
                      </dd>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-2 border-t border-forest/10">
                      <dt className="font-semibold text-ink">Product of Interest</dt>
                      <dd className="text-charcoal">{validatedEnquiry.product}</dd>
                    </div>
                    <div className="pt-2 border-t border-forest/10">
                      <dt className="font-semibold text-ink mb-1">Message</dt>
                      <dd className="text-charcoal whitespace-pre-line">
                        {validatedEnquiry.message}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    {hasWhatsAppNumber && (
                      <a
                        href={enquiryWhatsAppUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-ivory bg-forest hover:bg-forest-deep transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={handleCopyEnquiry}
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-forest bg-cream border border-forest/25 hover:border-forest rounded-md transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      {enquiryCopied ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Enquiry Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" aria-hidden="true" />
                          <span>Copy Enquiry Details</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleEditForm}
                      className="inline-flex items-center justify-center px-4 py-3 text-sm font-semibold text-charcoal hover:text-ink underline underline-offset-4 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest rounded-sm"
                    >
                      Edit Enquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-ink">
                      Request a Quote or Price
                    </h3>
                    <p className="mt-1.5 text-sm text-charcoal">
                      Prepare an enquiry for retail or wholesale foodstuff orders.
                    </p>
                    <p className="mt-2.5 text-xs text-charcoal/85 bg-cream border border-forest/15 rounded-md px-3.5 py-2.5 leading-relaxed">
                      Note: This form is not yet connected to an automated submission
                      service. Submitting validates your details so you can forward them via
                      WhatsApp or copy them directly.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-sm font-semibold text-ink mb-1.5"
                      >
                        Full Name <span className="text-[#8A2C2C]">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) {
                            setErrors((prev) => ({ ...prev, name: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                        placeholder="Enter your name"
                        className={`w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border rounded-md text-ink placeholder:text-charcoal/50 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest ${
                          errors.name ? 'border-[#9E2A2B]' : 'border-forest/20'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="enquiry-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E2A2B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-phone"
                        className="block text-sm font-semibold text-ink mb-1.5"
                      >
                        Phone Number <span className="text-[#8A2C2C]">*</span>
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => {
                          setPhone(e.target.value);
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: undefined }));
                          }
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                        placeholder="e.g. 0803..."
                        className={`w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border rounded-md text-ink placeholder:text-charcoal/50 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest ${
                          errors.phone ? 'border-[#9E2A2B]' : 'border-forest/20'
                        }`}
                      />
                      {errors.phone && (
                        <p
                          id="enquiry-phone-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E2A2B]"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-product"
                      className="block text-sm font-semibold text-ink mb-1.5"
                    >
                      Product of Interest <span className="text-[#8A2C2C]">*</span>
                    </label>
                    <select
                      id="enquiry-product"
                      name="product"
                      value={product}
                      onChange={(e) => {
                        setProduct(e.target.value);
                        if (errors.product) {
                          setErrors((prev) => ({ ...prev, product: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.product)}
                      aria-describedby={
                        errors.product ? 'enquiry-product-error' : undefined
                      }
                      className={`w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border rounded-md text-ink focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest ${
                        errors.product ? 'border-[#9E2A2B]' : 'border-forest/20'
                      }`}
                    >
                      {PRODUCT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.product && (
                      <p
                        id="enquiry-product-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E2A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.product}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-message"
                      className="block text-sm font-semibold text-ink mb-1.5"
                    >
                      Message <span className="text-[#8A2C2C]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) {
                          setErrors((prev) => ({ ...prev, message: undefined }));
                        }
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'enquiry-message-error' : undefined
                      }
                      placeholder="Tell us whether you are enquiring about retail or wholesale quantities, delivery, or discounts."
                      className={`w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border rounded-md text-ink placeholder:text-charcoal/50 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-forest ${
                        errors.message ? 'border-[#9E2A2B]' : 'border-forest/20'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="enquiry-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E2A2B]"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-ivory bg-forest hover:bg-forest-deep disabled:opacity-60 transition-colors duration-150 rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Prepare Enquiry</span>
                    </button>

                    {hasWhatsAppNumber && (
                      <a
                        href={whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-forest hover:text-[#7E5B24] underline underline-offset-4 transition-colors"
                      >
                        Or message us directly on WhatsApp
                      </a>
                    )}
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
