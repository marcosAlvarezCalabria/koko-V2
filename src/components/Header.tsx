import { MessageCircle, Timer } from "lucide-react";

import { siteConfig } from "@/data/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white/95 backdrop-blur">
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-3 py-3 xl:flex xl:justify-between xl:py-4">
        <a href="/" className="text-sm font-semibold leading-tight text-brand-900 sm:text-base">
          {siteConfig.businessName}
        </a>

        <nav className="order-last col-span-2 hidden flex-wrap justify-center gap-x-6 gap-y-2 text-sm md:flex xl:order-none">
          <a href="/#services">Services</a>
          <a href="/#about">Meet Liudmyla</a>
          <a href="/#gallery">Our work</a>
          <a href="/#prices">Prices</a>
          <a href="/#hours">Hours</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="flex items-center justify-center gap-2">
          <a
            href="/#express"
            aria-label="Express alterations, 10% surcharge"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#a8843f] bg-[#fbf6e8] px-3 py-2 text-sm font-semibold text-brand-900 transition-colors hover:bg-[#f4ead1]"
          >
            <Timer size={20} aria-hidden="true" />
            <span className="flex flex-col items-start leading-tight sm:hidden">
              <span>Express</span>
              <span className="text-xs">+10%</span>
            </span>
            <span className="hidden sm:inline">Express +10%</span>
          </a>
          <a
            href="/#contact"
            aria-label="Request a quote"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-1 whitespace-nowrap rounded-full bg-brand-900 px-2 py-2 text-xs font-medium text-white sm:gap-1.5 sm:px-4 sm:text-sm"
          >
            <MessageCircle size={18} className="h-4 w-4 sm:h-[18px] sm:w-[18px]" aria-hidden="true" />
            <span className="sm:hidden">Quote</span>
            <span className="hidden sm:inline">Request a quote</span>
          </a>
        </div>
      </div>
    </header>
  );
}
