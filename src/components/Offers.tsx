export function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="scroll-mt-24 pb-8 md:pb-12">
      <div className="container-page">
        <div className="mx-auto flex max-w-4xl flex-col items-start gap-3 rounded-2xl bg-[#f8e5ac] p-4 text-brand-900 md:flex-row md:items-center md:justify-between md:gap-6 md:p-5">
          <div className="max-w-2xl">
            <h2 id="offers-title" className="text-xl font-semibold md:text-2xl">
              3 for 2 on alterations
            </h2>
            <p className="mt-1 text-sm leading-6">
              Get three alterations and pay for two. The lowest-priced alteration is free.
            </p>
          </div>
          <a href="#contact" className="primary-action shrink-0">
            Ask about the offer
          </a>
        </div>
      </div>
    </section>
  );
}
