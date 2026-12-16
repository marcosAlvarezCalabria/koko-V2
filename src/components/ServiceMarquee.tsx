import { Fragment } from "react";

import { Promotion } from "@/components/Promotion";
import { services } from "@/data/site";

export function ServiceMarquee({ className = "" }: { className?: string }) {
  return (
    <section
      aria-label="Koko Atelier Galway services"
      className={`bg-black py-5 text-white ${className}`}
    >
      <div className="service-marquee overflow-hidden">
        <div className="service-marquee__track flex w-max items-center">
          {[false, true].map((repeated) => (
            <div key={String(repeated)} aria-hidden={repeated} className="flex shrink-0 items-center gap-6 px-3 md:gap-8 md:px-4">
              {services.map((service, index) => (
                <Fragment key={service.title}>
                  {index % 3 === 0 && <Promotion repeated={repeated || index > 0} />}
                  <div className="flex shrink-0 items-center gap-4 md:gap-5">
                    <span className="whitespace-nowrap text-lg font-semibold leading-none md:text-2xl">
                      {service.title}
                    </span>
                    <span className="size-2 shrink-0 rounded-full bg-brand-100" />
                    <span className="hidden whitespace-nowrap text-base font-medium leading-none text-white/75 md:inline">
                      {service.description}
                    </span>
                  </div>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
