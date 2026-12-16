export function Promotion({ repeated = false }: { repeated?: boolean }) {
  return (
    <a
      href="#contact"
      tabIndex={repeated ? -1 : undefined}
      aria-label="Ask about the offer: 3 for 2 on alterations. The lowest-priced alteration is free."
      className="inline-flex shrink-0 items-center gap-3 whitespace-nowrap text-sm leading-none text-[#e7c675] hover:text-[#ffe3a0] md:gap-4 md:text-base"
    >
      <span aria-hidden="true">✦</span>
      <span className="font-bold">3 for 2 on alterations</span>
      <span aria-hidden="true">·</span>
      <span className="font-medium">Lowest-priced alteration free</span>
      <span aria-hidden="true">✦</span>
    </a>
  );
}
