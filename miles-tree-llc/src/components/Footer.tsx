import { BUSINESS_INFO, TREE_SERVICES } from '../data/milesTreeData';

export function Footer() {
  return (
    <footer className="bg-[#111C16] text-[#D3DDD6] border-t border-[#22342A]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#24372C]">
          <div className="md:col-span-5">
            <p className="font-display text-xl font-bold text-white tracking-tight">
              Miles Tree LLC
            </p>
            <p className="mt-3 text-sm text-[#B8C6BC] leading-relaxed max-w-sm">
              Veteran-owned and fully insured tree service serving La Crosse, Onalaska,
              Holmen, West Salem, and the Coulee Region.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              Services
            </h3>
            <ul className="space-y-2 text-sm text-[#B8C6BC]">
              {TREE_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="hover:text-white transition-colors"
                  >
                    {service.shortLabel}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-white mb-3">
              Contact &amp; Hours
            </h3>
            <address className="not-italic space-y-2 text-sm text-[#B8C6BC]">
              <p>
                {BUSINESS_INFO.addressLine1}, {BUSINESS_INFO.addressLine2}
              </p>
              <p className="tabular-nums">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="text-white font-medium hover:underline"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p className="pt-1 tabular-nums text-xs text-[#95A79B]">
                {BUSINESS_INFO.hoursWeekday} · {BUSINESS_INFO.hoursSunday}
              </p>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#95A79B]">
          <p>
            © {new Date().getFullYear()} Miles Tree LLC · La Crosse, Wisconsin ·
            Veteran-Owned &amp; Fully Insured
          </p>
          <div className="flex items-center gap-6">
            <a href="#services" className="hover:text-white transition-colors">
              Services
            </a>
            <a href="#service-area" className="hover:text-white transition-colors">
              Service Area
            </a>
            <a href="#faq" className="hover:text-white transition-colors">
              FAQ
            </a>
            <a href="#estimate" className="hover:text-white transition-colors">
              Free Estimate
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
