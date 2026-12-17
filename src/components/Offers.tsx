export function Offers() {
  return (
    <section id="offers" aria-labelledby="offers-title" className="scroll-mt-24 pb-8 md:pb-12">
      <div className="container-page">
        <div className="mx-auto grid max-w-4xl items-center gap-6 rounded-2xl bg-[#fbf6e8] p-4 text-brand-900 md:grid-cols-2 md:gap-8 md:p-5">
          <img
            src="/images/services/three-for-two-alterations.webp"
            alt="Koko Atelier Galway 3 for 2 clothing alterations offer poster"
            width={1200}
            height={900}
            loading="lazy"
            decoding="async"
            className="h-auto w-full rounded-xl"
          />
          <div>
            <h2 id="offers-title" className="text-xl font-semibold md:text-2xl">
              3 for 2 on alterations
            </h2>
            <p className="mt-2 text-sm leading-6">
              Get three alterations and pay for two. The lowest-priced alteration is free.
            </p>
            <a href="#contact" className="primary-action mt-5">
              Ask about the offer
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
