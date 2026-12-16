import { Promotion } from "@/components/Promotion";
import { businessInfo, siteConfig } from "@/data/site";

const locationItems = [
  siteConfig.businessName,
  businessInfo.streetAddress,
  "Galway, Ireland"
];

export function LocationMarquee({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="Koko Atelier Galway location"
      className={`bg-black py-4 text-white ${className}`}
    >
      <div className="service-marquee overflow-hidden">
        <div className="service-marquee__track service-marquee__track--slow flex w-max items-center">
          {[false, true].map((repeated) => (
            <div key={String(repeated)} aria-hidden={repeated} className="flex shrink-0 items-center gap-6 px-3 md:gap-8 md:px-4">
              <Promotion repeated={repeated} />
              {locationItems.map((item) => (
                <div key={item} className="flex shrink-0 items-center gap-4 md:gap-5">
                  <span className="whitespace-nowrap text-sm font-semibold uppercase tracking-[0.18em] text-white md:text-base">
                    {item}
                  </span>
                  <span className="size-1.5 shrink-0 rounded-full bg-brand-100" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
