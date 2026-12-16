import { Star } from "lucide-react";

export function Promotion() {
  return (
    <a
      href="#additional-services"
      aria-label="3x2: read the 3 for 2 alterations offer details"
      className="promotion-cutout block w-[7.65rem] rotate-3 p-1.5 text-center text-brand-900 transition-transform duration-200 hover:rotate-0 focus-visible:rotate-0 motion-reduce:transition-none md:w-[9.35rem]"
    >
      <span className="block border border-dashed border-brand-900/45 px-1 pb-1.5 pt-2">
        <span className="flex items-center justify-center gap-1.5 pb-2">
          <Star aria-hidden="true" className="h-2.5 w-2.5 shrink-0 fill-current md:h-3 md:w-3" />
          <span className="block whitespace-nowrap text-4xl font-bold leading-none tracking-tight md:text-5xl">3x2</span>
          <Star aria-hidden="true" className="h-2.5 w-2.5 shrink-0 fill-current md:h-3 md:w-3" />
        </span>
        <span className="block bg-brand-900 py-1 text-[11px] font-semibold leading-tight text-[#f8e5ac] md:text-xs">on alterations</span>
      </span>
    </a>
  );
}
