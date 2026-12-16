export function Promotion() {
  return (
    <a
      href="#additional-services"
      aria-label="3x2: read the 3 for 2 alterations offer details"
      className="promotion-cutout block w-[7.65rem] rotate-3 px-3 py-3 text-center text-brand-900 transition-transform hover:rotate-0 focus-visible:rotate-0 md:w-[9.35rem] md:px-4 md:py-3.5"
    >
      <span className="block whitespace-nowrap text-xl font-bold leading-none md:text-2xl">3x2</span>
      <span className="mt-1 block text-xs font-semibold md:text-sm">on alterations</span>
    </a>
  );
}
