import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import {
  BUSINESS_INFO,
  SERVICE_COMMUNITIES,
  TREE_SERVICES,
} from '../data/milesTreeData';

interface EstimateSectionProps {
  preselectedServiceId: string;
  preselectedCommunity: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  email?: string;
  details?: string;
}

export function EstimateSection({
  preselectedServiceId,
  preselectedCommunity,
}: EstimateSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [community, setCommunity] = useState(preselectedCommunity || 'La Crosse');
  const [serviceId, setServiceId] = useState(
    preselectedServiceId || TREE_SERVICES[0].id
  );
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedServiceId) {
      setServiceId(preselectedServiceId);
      setSubmitted(false);
    }
  }, [preselectedServiceId]);

  useEffect(() => {
    if (preselectedCommunity) {
      setCommunity(preselectedCommunity);
      setSubmitted(false);
    }
  }, [preselectedCommunity]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    const digits = phone.replace(/\D/g, '');
    if (digits.length < 7) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (details.trim().length < 8) {
      nextErrors.details =
        'Briefly describe the tree(s), location on the property, or storm concern.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;
    setSubmitted(true);
  };

  const selectedServiceLabel =
    TREE_SERVICES.find((s) => s.id === serviceId)?.title ?? 'Tree Care Estimate';

  return (
    <section
      id="estimate"
      aria-labelledby="estimate-heading"
      className="py-16 sm:py-20 lg:py-24 bg-white border-t border-[#DFE3DC]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Direct Contact & NAP details */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium text-[#165B38] tracking-wide mb-2">
              Free On-Site Estimates
            </p>
            <h2
              id="estimate-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#121814] text-balance"
            >
              Request your quote from Miles Tree LLC.
            </h2>
            <p className="mt-4 text-base text-[#46524A] leading-relaxed">
              Send your property details below or call directly. We inspect every job in
              person so your estimate is accurate, fair, and completely transparent.
            </p>

            <dl className="mt-8 space-y-5 border-t border-[#DFE3DC] pt-6 text-sm sm:text-base">
              <div className="flex items-start gap-3.5">
                <Phone className="w-5 h-5 text-[#165B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#68736B]">Call or Text</dt>
                  <dd className="mt-0.5 font-semibold text-[#121814] tabular-nums">
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="hover:text-[#165B38] transition-colors"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail className="w-5 h-5 text-[#165B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#68736B]">Email</dt>
                  <dd className="mt-0.5 font-semibold text-[#121814]">
                    <a
                      href={BUSINESS_INFO.emailHref}
                      className="hover:text-[#165B38] transition-colors"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <MapPin className="w-5 h-5 text-[#165B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#68736B]">La Crosse Address</dt>
                  <dd className="mt-0.5 text-[#121814]">
                    {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="w-5 h-5 text-[#165B38] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-medium text-[#68736B]">Hours</dt>
                  <dd className="mt-0.5 text-[#121814] tabular-nums">
                    {BUSINESS_INFO.hoursWeekday}
                    <br />
                    {BUSINESS_INFO.hoursSunday}
                  </dd>
                </div>
              </div>
            </dl>
          </div>

          {/* Right: Validated Lead Capture Form */}
          <div className="lg:col-span-7 border border-[#DFE3DC] rounded-xl bg-[#F7F7F5] p-6 sm:p-8">
            {submitted ? (
              <div className="py-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-7 h-7 text-[#165B38] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-bold text-[#121814]">
                      Estimate request prepared for {name}
                    </h3>
                    <p className="mt-2 text-base text-[#46524A] leading-relaxed">
                      We have logged your request for{' '}
                      <strong className="font-semibold text-[#121814]">
                        {selectedServiceLabel}
                      </strong>{' '}
                      in{' '}
                      <strong className="font-semibold text-[#121814]">
                        {community}, WI
                      </strong>
                      . For immediate scheduling, call or send your request directly via
                      email below.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${BUSINESS_INFO.email}?subject=${encodeURIComponent(
                      `Free Estimate Request: ${selectedServiceLabel} (${community})`
                    )}&body=${encodeURIComponent(
                      `Name: ${name}\nPhone: ${phone}\nCommunity: ${community}, WI\nService: ${selectedServiceLabel}\n\nDetails:\n${details}`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Open in Email Client</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#121814] bg-white hover:bg-[#EFF1ED] border border-[#DFE3DC] rounded-lg transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4 text-[#165B38]" aria-hidden="true" />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setDetails('');
                    }}
                    className="px-4 py-3 text-sm font-medium text-[#46524A] hover:text-[#121814] cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="est-name"
                      className="block text-sm font-medium text-[#121814] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="est-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jordan Miller"
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] placeholder:text-[#8E9890] focus:outline-none focus:border-[#165B38]"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="est-phone"
                      className="block text-sm font-medium text-[#121814] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="est-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="(608) 555-0142"
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] placeholder:text-[#8E9890] tabular-nums focus:outline-none focus:border-[#165B38]"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]" role="alert">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="est-email"
                      className="block text-sm font-medium text-[#121814] mb-1.5"
                    >
                      Email Address (Optional)
                    </label>
                    <input
                      id="est-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] placeholder:text-[#8E9890] focus:outline-none focus:border-[#165B38]"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-[#B91C1C]" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="est-community"
                      className="block text-sm font-medium text-[#121814] mb-1.5"
                    >
                      City / Area
                    </label>
                    <select
                      id="est-community"
                      value={community}
                      onChange={(e) => setCommunity(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] focus:outline-none focus:border-[#165B38]"
                    >
                      {SERVICE_COMMUNITIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name}, WI
                        </option>
                      ))}
                      <option value="Other Nearby Area">Other Coulee Region Area</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="est-service"
                    className="block text-sm font-medium text-[#121814] mb-1.5"
                  >
                    Service Needed
                  </label>
                  <select
                    id="est-service"
                    value={serviceId}
                    onChange={(e) => setServiceId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] focus:outline-none focus:border-[#165B38]"
                  >
                    {TREE_SERVICES.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.number}. {service.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="est-details"
                    className="block text-sm font-medium text-[#121814] mb-1.5"
                  >
                    Project &amp; Tree Details
                  </label>
                  <textarea
                    id="est-details"
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Example: Large oak limb hanging over garage roof in South La Crosse, plus 1 backyard stump to grind."
                    className="w-full px-3.5 py-2.5 text-sm sm:text-base bg-white border border-[#DFE3DC] rounded-lg text-[#121814] placeholder:text-[#8E9890] focus:outline-none focus:border-[#165B38]"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs text-[#B91C1C]" role="alert">
                      {errors.details}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs text-[#68736B]">
                    No obligation · Free on-site walkthrough in La Crosse County
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-[#165B38] hover:bg-[#10452A] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#165B38]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Free Estimate Request</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
