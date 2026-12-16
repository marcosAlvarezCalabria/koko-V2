export function Promotion() {
  return (
    <a
      href="#contact"
      aria-label="Ask about the offer: 3 for 2 on alterations. The lowest-priced alteration is free."
      className="promotion-cutout block w-36 rotate-3 px-3 py-3 text-center text-brand-900 transition-transform hover:rotate-0 focus-visible:rotate-0 md:w-44 md:px-4 md:py-4"
    >
      <span className="flex items-center justify-center gap-1.5">
        <span aria-hidden="true" className="text-xs">✦</span>
        <span className="whitespace-nowrap text-2xl font-bold leading-none md:text-3xl">3 for 2</span>
        <span aria-hidden="true" className="text-xs">✦</span>
      </span>
      <span className="mt-1 block text-xs font-semibold md:text-sm">on alterations</span>
      <span className="mt-2 block border-t border-brand-900/25 pt-2 text-xs font-medium leading-snug">Lowest-priced alteration free</span>
    </a>
  );
}
