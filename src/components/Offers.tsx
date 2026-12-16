export function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="scroll-mt-24 pb-16 md:pb-24">
      <div className="container-page">
        <div className="flex flex-col items-start gap-6 rounded-2xl bg-[#f8e5ac] p-6 text-brand-900 md:flex-row md:items-center md:justify-between md:gap-10 md:p-10">
          <div className="max-w-2xl">
            <h2 id="offers-title" className="text-3xl font-semibold md:text-4xl">
              3 for 2 on alterations
            </h2>
            <p className="mt-3 text-lg leading-8">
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
