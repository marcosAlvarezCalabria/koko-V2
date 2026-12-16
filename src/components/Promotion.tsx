export function Promotion() {
  return (
    <a
      href="#additional-services"
      aria-label="3x2: read the 3 for 2 alterations offer details"
      className="relative block w-[7.65rem] rotate-3 text-center text-brand-900 transition-transform duration-200 hover:rotate-0 focus-visible:rotate-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f8e5ac] motion-reduce:transition-none md:w-[9.35rem]"
    >
      <img
        src="/images/alterations-coupon-transparent.webp"
        alt=""
        width={600}
        height={336}
        className="block h-auto w-full"
      />
      <span className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="block whitespace-nowrap text-3xl font-bold leading-none tracking-tight md:text-4xl">3x2</span>
        <span className="mt-0.5 block text-[10px] font-semibold leading-tight md:text-xs">on alterations</span>
      </span>
    </a>
  );
}
